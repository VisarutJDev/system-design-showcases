import type { Showcase } from './types'

export const showcases: Showcase[] = [
  {
    id: 'global-messaging-scale',
    title: 'Scaling a Global Messaging App',
    category: 'architecture',
    description: 'Inside the distributed architecture that handled 450K messages per second with sub-100ms latency across 8 continents.',
    icon: 'chat',
    featured: true,
    summary: 'WhatsApp-scale messaging requires careful partitioning of message queues, stateless message brokers, and region-aware routing. This showcase walks through the architectural decisions that enabled 99.99% uptime.',
    diagram: {
      nodes: [
        { id: 'client', label: 'Mobile Client', type: 'client', x: 50, y: 200 },
        { id: 'gateway', label: 'API Gateway', type: 'gateway', x: 200, y: 200 },
        { id: 'auth', label: 'Auth Service', type: 'service', x: 200, y: 80 },
        { id: 'msg-router', label: 'Message Router', type: 'service', x: 380, y: 200 },
        { id: 'kafka', label: 'Kafka Cluster', type: 'queue', x: 560, y: 200 },
        { id: 'consumer', label: 'Message Consumer', type: 'service', x: 560, y: 340 },
        { id: 'cassandra', label: 'Cassandra DB', type: 'database', x: 740, y: 200 },
        { id: 'redis', label: 'Redis Presence', type: 'cache', x: 380, y: 340 },
      ],
      edges: [
        { id: 'e1', from: 'client', to: 'gateway', label: 'HTTPS/WSS' },
        { id: 'e2', from: 'gateway', to: 'auth', label: 'JWT verify' },
        { id: 'e3', from: 'gateway', to: 'msg-router' },
        { id: 'e4', from: 'msg-router', to: 'kafka', label: 'produce' },
        { id: 'e5', from: 'msg-router', to: 'redis', label: 'presence check' },
        { id: 'e6', from: 'kafka', to: 'consumer', label: 'consume' },
        { id: 'e7', from: 'consumer', to: 'cassandra', label: 'persist' },
      ],
    },
    codeSnippets: [
      {
        label: 'Kafka Producer — Message Partitioning',
        language: 'go',
        code: `func (p *MessageProducer) Send(ctx context.Context, msg *Message) error {
    // Partition by conversation ID for ordered delivery
    partitionKey := []byte(msg.ConversationID)

    record := &kgo.Record{
        Topic: "messages.v2",
        Key:   partitionKey,
        Value: msg.Encode(),
        Headers: []kgo.RecordHeader{
            {Key: "region", Value: []byte(msg.OriginRegion)},
            {Key: "priority", Value: []byte(msg.Priority)},
        },
    }

    return p.client.ProduceSync(ctx, record).FirstErr()
}`,
      },
      {
        label: 'Cassandra Schema — Time-Series Messages',
        language: 'sql',
        code: `CREATE TABLE messages (
    conversation_id  UUID,
    bucket           TIMESTAMP,  -- 1-hour time bucket
    message_id       TIMEUUID,
    sender_id        UUID,
    content          TEXT,
    content_type     TEXT,
    delivered_at     TIMESTAMP,
    PRIMARY KEY ((conversation_id, bucket), message_id)
) WITH CLUSTERING ORDER BY (message_id DESC)
  AND compaction = {'class': 'TimeWindowCompactionStrategy',
                    'compaction_window_size': 1,
                    'compaction_window_unit': 'HOURS'};`,
      },
    ],
    keyInsights: [
      'Partition Kafka topics by conversation_id to guarantee message ordering within a conversation without global coordination.',
      'Use time-bucket partitioning in Cassandra to cap partition size and enable efficient range scans by recency.',
      'Keep presence data (online/offline/typing) in Redis with TTL — never persist ephemeral state to the primary DB.',
      'Deploy message routers in every region; route between regions only when the recipient is not local.',
    ],
  },
  {
    id: 'redis-rate-limiter',
    title: 'Redis Sliding Window Rate Limiter',
    category: 'infrastructure',
    description: 'Implementing a distributed rate limiter with Redis sorted sets that handles 8.4M requests/sec with sub-millisecond overhead.',
    icon: 'speed',
    featured: true,
    summary: 'Token bucket and fixed window algorithms fail under burst traffic. The sliding window log algorithm using Redis sorted sets provides precise rate limiting at the cost of memory proportional to request volume.',
    diagram: {
      nodes: [
        { id: 'lb', label: 'Load Balancer', type: 'gateway', x: 50, y: 200 },
        { id: 'api1', label: 'API Server 1', type: 'service', x: 240, y: 120 },
        { id: 'api2', label: 'API Server 2', type: 'service', x: 240, y: 280 },
        { id: 'limiter', label: 'Rate Limiter', type: 'service', x: 420, y: 200 },
        { id: 'redis', label: 'Redis Cluster', type: 'cache', x: 600, y: 200 },
        { id: 'backend', label: 'Backend Service', type: 'service', x: 780, y: 200 },
      ],
      edges: [
        { id: 'e1', from: 'lb', to: 'api1' },
        { id: 'e2', from: 'lb', to: 'api2' },
        { id: 'e3', from: 'api1', to: 'limiter', label: 'check limit' },
        { id: 'e4', from: 'api2', to: 'limiter', label: 'check limit' },
        { id: 'e5', from: 'limiter', to: 'redis', label: 'ZADD/ZCOUNT' },
        { id: 'e6', from: 'limiter', to: 'backend', label: '200 OK', dashed: true },
      ],
    },
    codeSnippets: [
      {
        label: 'Sliding Window — Lua Script (atomic)',
        language: 'bash',
        code: `-- Atomic sliding window check using Redis Lua
local key = KEYS[1]
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])  -- milliseconds
local limit = tonumber(ARGV[3])

-- Remove expired entries outside the window
redis.call('ZREMRANGEBYSCORE', key, '-inf', now - window)

-- Count requests in current window
local count = redis.call('ZCARD', key)

if count < limit then
    -- Add current request with score = timestamp
    redis.call('ZADD', key, now, now .. '-' .. math.random())
    redis.call('PEXPIRE', key, window)
    return {1, limit - count - 1}  -- allowed, remaining
else
    return {0, 0}  -- rejected
end`,
      },
      {
        label: 'Go Middleware Integration',
        language: 'go',
        code: `func RateLimitMiddleware(limiter *RateLimiter) func(http.Handler) http.Handler {
    return func(next http.Handler) http.Handler {
        return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
            key := "rl:" + extractClientID(r)
            allowed, remaining, err := limiter.Allow(r.Context(), key)

            w.Header().Set("X-RateLimit-Limit", "1000")
            w.Header().Set("X-RateLimit-Remaining", strconv.Itoa(remaining))

            if err != nil || !allowed {
                w.Header().Set("Retry-After", "1")
                http.Error(w, "rate limit exceeded", http.StatusTooManyRequests)
                return
            }
            next.ServeHTTP(w, r)
        })
    }
}`,
      },
    ],
    keyInsights: [
      'Lua scripts in Redis execute atomically — no race conditions between ZREMRANGEBYSCORE and ZCARD operations.',
      'Sliding window uses more memory than fixed window (O(requests) vs O(1)) but eliminates boundary burst attacks.',
      'Use Redis Cluster with consistent hashing on the rate limit key to distribute load without central bottleneck.',
      'Return X-RateLimit-Remaining headers — clients that respect them dramatically reduce 429 rates.',
    ],
  },
  {
    id: 'zero-trust-security',
    title: 'Zero Trust Security Architecture',
    category: 'security',
    description: 'Implementing service-to-service authentication in hostile environments — mutual TLS, SPIFFE/SPIRE, and short-lived credentials.',
    icon: 'verified_user',
    featured: false,
    summary: 'Perimeter-based security assumes the internal network is safe. Zero Trust treats every request as potentially hostile, requiring continuous verification of identity, device health, and authorization.',
    diagram: {
      nodes: [
        { id: 'spire', label: 'SPIRE Server', type: 'service', x: 400, y: 50 },
        { id: 'svc-a', label: 'Service A', type: 'service', x: 150, y: 200 },
        { id: 'svc-b', label: 'Service B', type: 'service', x: 650, y: 200 },
        { id: 'envoy-a', label: 'Envoy Proxy A', type: 'gateway', x: 150, y: 340 },
        { id: 'envoy-b', label: 'Envoy Proxy B', type: 'gateway', x: 650, y: 340 },
        { id: 'opa', label: 'OPA Policy Engine', type: 'service', x: 400, y: 340 },
      ],
      edges: [
        { id: 'e1', from: 'spire', to: 'envoy-a', label: 'SVID cert', dashed: true },
        { id: 'e2', from: 'spire', to: 'envoy-b', label: 'SVID cert', dashed: true },
        { id: 'e3', from: 'svc-a', to: 'envoy-a' },
        { id: 'e4', from: 'envoy-a', to: 'envoy-b', label: 'mTLS' },
        { id: 'e5', from: 'envoy-b', to: 'svc-b' },
        { id: 'e6', from: 'envoy-a', to: 'opa', label: 'authz check' },
      ],
    },
    codeSnippets: [
      {
        label: 'SPIRE Entry Registration',
        language: 'bash',
        code: `# Register service identity with SPIRE
spire-server entry create \\
  -spiffeID spiffe://prod.internal/ns/payments/sa/processor \\
  -parentID spiffe://prod.internal/k8s-workload-registrar/node \\
  -selector k8s:ns:payments \\
  -selector k8s:sa:processor \\
  -ttl 3600

# Verify issued SVID
spire-agent api fetch x509 \\
  -socketPath /run/spire/sockets/agent.sock | \\
  openssl x509 -noout -text | grep -A2 "Subject Alternative"`,
      },
      {
        label: 'OPA Authorization Policy',
        language: 'bash',
        code: `package istio.authz

import future.keywords.if

default allow := false

allow if {
    # Verify caller SPIFFE ID matches allowed callers
    input.source.principal in allowed_callers[input.request.http.path]
    # Verify request method is permitted
    input.request.http.method in allowed_methods[input.request.http.path]
}

allowed_callers := {
    "/v1/process-payment": {
        "spiffe://prod.internal/ns/api-gateway/sa/gateway",
    },
    "/v1/refund": {
        "spiffe://prod.internal/ns/admin/sa/refund-service",
    },
}`,
      },
    ],
    keyInsights: [
      'SPIFFE SVIDs are short-lived X.509 certificates (1-hour TTL) — rotate continuously, never store long-lived credentials.',
      'mTLS between services proves both identity and encrypts in transit — eliminate the "trusted internal network" assumption.',
      'Externalizing authorization to OPA decouples policy from code — change who can call what without redeploying services.',
      'Log every authorization decision, not just failures — zero-trust forensics requires the full request graph.',
    ],
  },
  {
    id: 'nosql-cassandra-deep-dive',
    title: 'NoSQL Deep Dive: Cassandra',
    category: 'database',
    description: 'Comparing DynamoDB, Cassandra, and ScyllaDB for high-throughput write operations exceeding 500K writes/sec.',
    icon: 'storage',
    featured: true,
    summary: 'Wide-column stores like Cassandra excel at append-heavy workloads with predictable access patterns. This showcase explores data modeling, compaction strategies, and the partition key decisions that determine whether Cassandra shines or sinks.',
    diagram: {
      nodes: [
        { id: 'app', label: 'Application', type: 'client', x: 50, y: 200 },
        { id: 'driver', label: 'Cassandra Driver', type: 'service', x: 220, y: 200 },
        { id: 'coord', label: 'Coordinator Node', type: 'service', x: 420, y: 200 },
        { id: 'node1', label: 'Data Node 1', type: 'database', x: 600, y: 100 },
        { id: 'node2', label: 'Data Node 2', type: 'database', x: 600, y: 200 },
        { id: 'node3', label: 'Data Node 3', type: 'database', x: 600, y: 300 },
      ],
      edges: [
        { id: 'e1', from: 'app', to: 'driver' },
        { id: 'e2', from: 'driver', to: 'coord', label: 'CQL' },
        { id: 'e3', from: 'coord', to: 'node1', label: 'RF=3' },
        { id: 'e4', from: 'coord', to: 'node2', label: 'RF=3' },
        { id: 'e5', from: 'coord', to: 'node3', label: 'RF=3' },
        { id: 'e6', from: 'node1', to: 'node2', label: 'repair', dashed: true },
      ],
    },
    codeSnippets: [
      {
        label: 'Data Model — Time-Series Events',
        language: 'sql',
        code: `-- Anti-pattern: unbounded partition growth
CREATE TABLE events_bad (
    user_id   UUID PRIMARY KEY,
    events    LIST<FROZEN<event>>  -- grows forever!
);

-- Correct: bucket by time to cap partition size
CREATE TABLE events (
    user_id   UUID,
    day       DATE,          -- partition key bounding
    event_id  TIMEUUID,      -- clustering, newest first
    type      TEXT,
    payload   BLOB,
    PRIMARY KEY ((user_id, day), event_id)
) WITH CLUSTERING ORDER BY (event_id DESC)
  AND default_time_to_live = 7776000  -- 90 days
  AND compaction = {
    'class': 'TimeWindowCompactionStrategy',
    'compaction_window_unit': 'DAYS',
    'compaction_window_size': 1
  };`,
      },
      {
        label: 'Write Path — Batch Insert',
        language: 'go',
        code: `func (r *EventRepository) BulkInsert(ctx context.Context, events []*Event) error {
    batch := r.session.NewBatch(gocql.UnloggedBatch)

    for _, e := range events {
        day := e.OccurredAt.Truncate(24 * time.Hour)
        batch.Query(
            \`INSERT INTO events (user_id, day, event_id, type, payload)
             VALUES (?, ?, now(), ?, ?)\`,
            e.UserID, day, e.Type, e.Payload,
        )
    }

    // Unlogged batch: all mutations to same partition
    // Logged batch: use only for cross-partition atomicity
    return r.session.ExecuteBatch(batch)
}`,
      },
    ],
    keyInsights: [
      'Design partition keys for even distribution — a hot partition in Cassandra means one node handles all the load.',
      "Unbounded partitions are Cassandra's #1 footgun: always include a time bucket in the partition key for time-series data.",
      'Unlogged batches are a performance hint for same-partition mutations, not an atomicity guarantee like SQL transactions.',
      'TWCS (TimeWindowCompactionStrategy) dramatically reduces compaction overhead for TTL-heavy time-series workloads.',
    ],
  },
  {
    id: 'microservices-vs-monolith',
    title: 'Microservices vs Modular Monolith',
    category: 'architecture',
    description: 'A definitive guide on identifying the Modular Monolith tipping point for growth-stage teams.',
    icon: 'account_tree',
    featured: true,
    summary: 'Microservices add operational complexity before your team is ready — network failures, distributed tracing, and deployment choreography become full-time jobs. This showcase defines the right inflection point.',
    diagram: {
      nodes: [
        { id: 'client', label: 'Web Client', type: 'client', x: 50, y: 200 },
        { id: 'api', label: 'Modular Monolith', type: 'service', x: 300, y: 200 },
        { id: 'user-mod', label: 'User Module', type: 'service', x: 500, y: 100 },
        { id: 'order-mod', label: 'Order Module', type: 'service', x: 500, y: 200 },
        { id: 'notify-mod', label: 'Notify Module', type: 'service', x: 500, y: 300 },
        { id: 'db', label: 'PostgreSQL', type: 'database', x: 700, y: 200 },
      ],
      edges: [
        { id: 'e1', from: 'client', to: 'api', label: 'REST' },
        { id: 'e2', from: 'api', to: 'user-mod', label: 'in-process' },
        { id: 'e3', from: 'api', to: 'order-mod', label: 'in-process' },
        { id: 'e4', from: 'api', to: 'notify-mod', label: 'in-process' },
        { id: 'e5', from: 'user-mod', to: 'db' },
        { id: 'e6', from: 'order-mod', to: 'db' },
      ],
    },
    codeSnippets: [
      {
        label: 'Module Boundary Interface',
        language: 'go',
        code: `// modules/orders/api.go — public interface only
package orders

// OrderService is the only surface the rest of the monolith can touch.
// Internal types, DB queries, and business logic stay private.
type OrderService interface {
    Create(ctx context.Context, req CreateOrderRequest) (*Order, error)
    GetByUser(ctx context.Context, userID string, opts ListOptions) ([]*Order, error)
    Cancel(ctx context.Context, orderID string, reason string) error
}

// Cross-module communication via domain events (not direct calls)
type OrderCreatedEvent struct {
    OrderID   string
    UserID    string
    Total     decimal.Decimal
    Items     []OrderItem
    OccuredAt time.Time
}`,
      },
      {
        label: 'Tipping Point Decision Matrix',
        language: 'bash',
        code: `# Signs you're ready for service extraction:
# ✓ Module has a dedicated team (Conway's Law)
# ✓ Module has different scaling requirements (10x DB reads vs writes)
# ✓ Module needs independent deployment cycle
# ✓ Module has unique tech requirements (ML model serving)
# ✓ Module's SLA is stricter than the monolith's

# Red flags that you're NOT ready:
# ✗ Team < 50 engineers
# ✗ No distributed tracing in place
# ✗ Shared DB schema across modules
# ✗ No contract testing between callers
# ✗ Splitting for "hygiene" not business need`,
      },
    ],
    keyInsights: [
      'Start with a modular monolith where module boundaries are enforced by package visibility, not network calls.',
      'Cross-module calls should use domain events via an in-process event bus — this makes future extraction trivial.',
      'You should be able to draw a clean dependency graph with no cycles before considering service extraction.',
      'Teams, not architects, should drive extraction — a service needs a team; teams should not share a service.',
    ],
  },
  {
    id: 'cdn-edge-caching',
    title: 'CDN Edge Caching Strategy',
    category: 'infrastructure',
    description: 'Achieving sub-100ms global content delivery with intelligent cache invalidation and origin shielding.',
    icon: 'public',
    featured: false,
    summary: 'A CDN is only as good as its cache hit ratio. This showcase covers cache key design, surrogate keys for surgical invalidation, origin shielding topology, and stale-while-revalidate patterns for zero-downtime deploys.',
    diagram: {
      nodes: [
        { id: 'user', label: 'End User', type: 'client', x: 50, y: 200 },
        { id: 'edge', label: 'Edge PoP', type: 'gateway', x: 220, y: 200 },
        { id: 'shield', label: 'Origin Shield', type: 'cache', x: 430, y: 200 },
        { id: 'origin', label: 'Origin Server', type: 'service', x: 640, y: 200 },
        { id: 'storage', label: 'Object Storage', type: 'storage', x: 640, y: 340 },
        { id: 'purge', label: 'Cache Purge API', type: 'service', x: 430, y: 80 },
      ],
      edges: [
        { id: 'e1', from: 'user', to: 'edge', label: '14ms' },
        { id: 'e2', from: 'edge', to: 'shield', label: 'cache miss', dashed: true },
        { id: 'e3', from: 'shield', to: 'origin', label: 'miss', dashed: true },
        { id: 'e4', from: 'origin', to: 'storage', label: 'fetch asset' },
        { id: 'e5', from: 'purge', to: 'edge', label: 'PURGE /tag/product-123' },
        { id: 'e6', from: 'purge', to: 'shield', label: 'invalidate' },
      ],
    },
    codeSnippets: [
      {
        label: 'Cache-Control Headers',
        language: 'go',
        code: `func (h *ProductHandler) Get(w http.ResponseWriter, r *http.Request) {
    product, _ := h.svc.GetProduct(r.Context(), chi.URLParam(r, "id"))

    // CDN caches for 1 hour, browser for 5 minutes
    // stale-while-revalidate: serve stale while fetching fresh
    w.Header().Set("Cache-Control", "public, s-maxage=3600, max-age=300, stale-while-revalidate=60")

    // Surrogate keys: tag this response for surgical purging
    // Purging "product-42" invalidates all pages featuring product 42
    w.Header().Set("Surrogate-Key", fmt.Sprintf(
        "product-%s category-%s", product.ID, product.CategoryID,
    ))

    json.NewEncoder(w).Encode(product)
}`,
      },
      {
        label: 'Surrogate Key Purge',
        language: 'bash',
        code: `# Purge all CDN edges caching a specific product
# (after a price update, for example)
curl -X POST https://api.fastly.com/service/{id}/purge/product-42 \\
  -H "Fastly-Key: $FASTLY_TOKEN"

# Purge an entire category (e.g., after a promotion goes live)
curl -X POST https://api.fastly.com/service/{id}/purge/category-electronics \\
  -H "Fastly-Key: $FASTLY_TOKEN"

# Soft-purge: mark stale instead of evicting (SWR continues serving)
curl -X POST https://api.fastly.com/service/{id}/purge/product-42 \\
  -H "Fastly-Key: $FASTLY_TOKEN" \\
  -H "Fastly-Soft-Purge: 1"`,
      },
    ],
    keyInsights: [
      'Surrogate keys (cache tags) enable surgical invalidation — purge all pages mentioning "product-42" in one API call.',
      'Origin shielding collapses all edge cache misses to a single PoP — your origin sees 1 request instead of 200.',
      'stale-while-revalidate prevents thundering herd on expiry — serve stale content immediately while fetching fresh in background.',
      'Vary: Accept-Encoding is fine; Vary: Cookie or Authorization fragments your cache into user-specific entries — avoid it.',
    ],
  },
]
