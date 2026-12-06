export type CodeLanguage = 'rust' | 'json' | 'ts' | 'bash' | 'sql' | 'toml';

export type LandingSectionId =
  | 'framework'
  | 'contracts'
  | 'data'
  | 'hypermedia'
  | 'security'
  | 'caching'
  | 'testing'
  | 'tooling'
  | 'benchmarks'
  | 'faq';

export interface NavSection {
  readonly id: LandingSectionId;
  readonly label: string;
}

export interface HeroPreviewTab {
  readonly id: 'contract' | 'item' | 'collection' | 'sdk';
  readonly label: string;
  readonly filename: string;
  readonly badge: string;
  readonly lang: CodeLanguage;
  readonly code: string;
}

export interface CapabilityLink {
  readonly title: string;
  readonly href: string;
  readonly description: string;
}

export interface CapabilityGroup {
  readonly category: string;
  readonly items: readonly CapabilityLink[];
}

export interface ShowcaseItem {
  readonly title: string;
  readonly description: string;
  readonly href: string;
  readonly linkLabel: string;
  readonly filename: string;
  readonly badge?: string;
  readonly lang: CodeLanguage;
  readonly code: string;
}

export interface ShowcaseBand {
  readonly id: LandingSectionId;
  readonly title: string;
  readonly lead: string;
  readonly items: readonly ShowcaseItem[];
}

export interface ProjectTreeEntry {
  readonly path: string;
  readonly note: string;
  readonly depth: 0 | 1 | 2 | 3;
  readonly kind: 'dir' | 'file' | 'external';
}

export interface BenchmarkMetric {
  readonly workload: string;
  readonly route: string;
  readonly delta: string;
  readonly veyrheimUs: number;
  readonly rawUs: number;
  readonly summary: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export const HERO_CLI_COMMAND = 'veyrheim new acme-api';

export const NAV_SECTIONS: readonly NavSection[] = [
  { id: 'framework', label: 'Framework' },
  { id: 'contracts', label: 'Contracts & state' },
  { id: 'data', label: 'Data & querying' },
  { id: 'hypermedia', label: 'Hypermedia & specs' },
  { id: 'security', label: 'Security & hooks' },
  { id: 'caching', label: 'HTTP caching' },
  { id: 'testing', label: 'Validation & testing' },
  { id: 'tooling', label: 'CLI & vertical slices' },
  { id: 'benchmarks', label: 'Benchmarks' },
  { id: 'faq', label: 'FAQ' },
];

export const HERO_PREVIEW_TABS: readonly HeroPreviewTab[] = [
  {
    id: 'contract',
    label: 'Resource contract',
    filename: 'src/book/mod.rs',
    badge: 'Rust',
    lang: 'rust',
    code: `#[derive(ApiResource, garde::Validate, Default, Clone, Debug)]
#[api(
    short_name = "Book",
    path = "/api/books",
    types = ["https://schema.org/Book"],
    cache(etag, max_age = 30, shared_max_age = 120),
    operations(
        get(provider = BookItemProvider),
        get_collection(provider = BookCollectionProvider),
        post(processor = CreateBookProcessor),
        patch(provider = BookItemProvider, processor = UpdateBookProcessor),
        delete(provider = BookItemProvider, processor = DeleteBookProcessor),
    ),
)]
pub struct Book {
    #[api(read, identifier)]
    pub id: Uuid,

    #[api(read, write, filter(search = "partial", case_insensitive), sortable)]
    #[garde(length(min = 1, max = 255))]
    pub title: String,

    #[api(read, write, filter(range), sortable)]
    pub price: Decimal,

    #[api(read, write, filter(exact), iri = "https://schema.org/author")]
    pub author: Iri<Author>,
}`,
  },
  {
    id: 'item',
    label: 'JSON-LD item',
    filename: 'GET /api/books/0195f1a2-7b3c-7000-8000-000000000001',
    badge: 'application/ld+json',
    lang: 'json',
    code: `{
  "@context": "/api/contexts/Book",
  "@id": "/api/books/0195f1a2-7b3c-7000-8000-000000000001",
  "@type": ["Book", "https://schema.org/Book"],
  "id": "0195f1a2-7b3c-7000-8000-000000000001",
  "title": "Dune",
  "price": "19.99",
  "author": "/api/authors/0195f1a2-7b3c-7000-8000-0000000000aa"
}`,
  },
  {
    id: 'collection',
    label: 'Hydra collection',
    filename: 'GET /api/books?title=dune&order[price]=asc',
    badge: 'hydra:Collection',
    lang: 'json',
    code: `{
  "@context": "/api/contexts/Book",
  "@id": "/api/books",
  "@type": "hydra:Collection",
  "hydra:totalItems": 1,
  "hydra:member": [
    {
      "@id": "/api/books/0195f1a2-7b3c-7000-8000-000000000001",
      "@type": ["Book", "https://schema.org/Book"],
      "id": "0195f1a2-7b3c-7000-8000-000000000001",
      "title": "Dune",
      "price": "19.99",
      "author": "/api/authors/0195f1a2-7b3c-7000-8000-0000000000aa"
    }
  ],
  "hydra:view": {
    "@id": "/api/books?title=dune&order[price]=asc&page=1",
    "@type": "hydra:PartialCollectionView"
  },
  "hydra:search": {
    "@type": "hydra:IriTemplate",
    "hydra:template": "/api/books{?title,price[gte],price[lte],author,order[title],order[price]}",
    "hydra:variableRepresentation": "hydra:BasicRepresentation"
  }
}`,
  },
  {
    id: 'sdk',
    label: 'TypeScript SDK',
    filename: 'frontend/src/api.ts',
    badge: 'veyrheim generate:ts',
    lang: 'ts',
    code: `export interface Book {
  "@context"?: string;
  "@id": string;
  "@type": string | string[];
  id: string;
  title: string;
  price: string;
  author: string;
}

export interface BookCollection {
  "@context"?: string;
  "@id": string;
  "@type": "hydra:Collection";
  "hydra:totalItems"?: number;
  "hydra:member": Book[];
}

const api = new BookstoreClient({ baseUrl: "https://api.example.com" });
const books: BookCollection = await api.getBookCollection({
  title: "dune",
  "order[price]": "asc",
});`,
  },
];

export const CAPABILITY_GROUPS: readonly CapabilityGroup[] = [
  {
    category: 'Contracts & state',
    items: [
      {
        title: 'Resources & contracts',
        href: '/docs/core/resources',
        description:
          'Define public API schemas with #[derive(ApiResource)] and zero persistence attributes.',
      },
      {
        title: 'Providers & processors',
        href: '/docs/core/providers-and-processors',
        description:
          'Wire explicit read and write handlers with dependency injection checked at startup.',
      },
      {
        title: 'Operations & DTOs',
        href: '/docs/core/operations',
        description:
          'Configure CRUD endpoints, subresources, and custom operations with separate input and output DTOs.',
      },
      {
        title: 'Project structure',
        href: '/docs/project-structure',
        description:
          'Organize resources as vertical slices that keep contracts, mappers, providers, and processors together.',
      },
    ],
  },
  {
    category: 'Data & querying',
    items: [
      {
        title: 'Filters & sorting',
        href: '/docs/data/filters-and-sorting',
        description:
          'Map generated Filterable enums exhaustively so unmapped columns fail in rustc.',
      },
      {
        title: 'Relations & subresources',
        href: '/docs/data/relations-and-subresources',
        description:
          'Link resources with typed Iri<T> references, embedded payloads, and nested collection routes.',
      },
      {
        title: 'Validation',
        href: '/docs/data/validation',
        description:
          'Validate write payloads with garde rules and return structured 422 Hydra constraint violations.',
      },
      {
        title: 'Pagination & groups',
        href: '/docs/data/pagination',
        description:
          'Serve offset, cursor, or partial collections alongside field-level serialization groups.',
      },
    ],
  },
  {
    category: 'Hypermedia & specs',
    items: [
      {
        title: 'JSON-LD & Hydra',
        href: '/docs/hypermedia/jsonld-and-hydra',
        description:
          'Serve Entrypoint, /contexts/*, /docs.jsonld, and RFC 9110 content negotiation automatically.',
      },
      {
        title: 'OpenAPI 3.1 & UIs',
        href: '/docs/hypermedia/openapi-and-uis',
        description:
          'Mount Swagger UI, ReDoc, and Scalar from the same compile-time resource metadata.',
      },
      {
        title: 'TypeScript SDK',
        href: '/docs/tooling/cli-and-codegen#typescript-sdk-generation-and-shell-completions',
        description:
          'Generate typed TypeScript models and fetch clients directly from your OpenAPI 3.1 schema.',
      },
      {
        title: 'Workspace & AI docs',
        href: '/docs/architecture/overview',
        description:
          'Inspect the 10-crate workspace layout, architecture decisions, and machine-readable /llms.txt docs.',
      },
    ],
  },
  {
    category: 'Security, caching & tooling',
    items: [
      {
        title: 'Authentication & security',
        href: '/docs/production/security',
        description:
          'Evaluate compile-time security expressions, custom voters, JWT authenticators, and field redaction.',
      },
      {
        title: 'Hooks & decorators',
        href: '/docs/production/extensibility',
        description:
          'Intercept requests with lifecycle hooks, decorate providers, or publish async side effects.',
      },
      {
        title: 'HTTP caching',
        href: '/docs/production/caching',
        description:
          'Generate SHA-256 ETags, 304 responses, Cache-Tags, and automatic IRI-based proxy purging.',
      },
      {
        title: 'Testing & benchmarks',
        href: '/docs/tooling/testing',
        description:
          'Test the full HTTP pipeline in process with TestClient and verify overhead with Criterion.',
      },
    ],
  },
];

export const SHOWCASE_BANDS: readonly ShowcaseBand[] = [
  {
    id: 'contracts',
    title: 'Pure contracts. Explicit state.',
    lead: 'API resources describe only the wire contract. Database queries, transactions, and external calls live in explicit providers and processors.',
    items: [
      {
        title: 'Resources without ORM attributes.',
        description:
          'Every #[derive(ApiResource)] struct stays decoupled from SeaORM or SQL tables. Changing a database column never leaks into your public JSON-LD vocabulary.',
        href: '/docs/core/resources',
        linkLabel: 'Read the resources guide',
        filename: 'src/book/mod.rs',
        badge: 'Contract',
        lang: 'rust',
        code: `#[derive(ApiResource, garde::Validate, Default, Clone, Debug)]
#[api(
    short_name = "Book",
    path = "/api/books",
    types = ["https://schema.org/Book"],
    operations(
        get(provider = BookItemProvider),
        get_collection(provider = BookCollectionProvider),
        post(processor = CreateBookProcessor),
    ),
)]
pub struct Book {
    #[api(read, identifier)]
    pub id: Uuid,

    #[api(read, write, filter(search = "partial", case_insensitive), sortable)]
    pub title: String,

    #[api(read, write, filter(range), sortable)]
    pub price: Decimal,

    #[api(read, write, filter(exact), iri = "https://schema.org/author")]
    pub author: Iri<Author>,
}`,
      },
      {
        title: 'Providers and processors injected at startup.',
        description:
          'Declare dependencies with #[provider(...)] or #[processor(...)]. Missing state or unregistered handlers fail when App::build runs, before a single socket opens.',
        href: '/docs/core/providers-and-processors',
        linkLabel: 'Explore providers and processors',
        filename: 'src/book/provider/collection.rs',
        badge: 'Provider',
        lang: 'rust',
        code: `#[provider(db: DatabaseConnection)]
impl CollectionProvider<Book> for BookCollectionProvider {
    async fn provide(&self, ctx: &CollectionContext<Book>) -> Result<Page<Book>, ApiError> {
        let mut query = entity::Entity::find();
        if ctx.filters().author_name.is_some() {
            query = query.join(JoinType::InnerJoin, entity::Relation::Author.def());
        }
        query = query.apply_filters(ctx.filters(), book_column);

        if ctx.pagination().cursor().is_some() {
            return paginate_cursor(
                query,
                entity::Column::Id,
                ctx.pagination(),
                &self.db,
                |m| m.id,
                to_book,
            )
            .await;
        }

        query = query.apply_order(ctx.order(), book_column);
        paginate(query, ctx.pagination(), &self.db, to_book).await
    }
}`,
      },
    ],
  },
  {
    id: 'data',
    title: 'Compile-time queries, filters, and relations.',
    lead: 'Veyrheim generates typed filter enums and IRI wrappers from your resource definition so rustc verifies every query mapping.',
    items: [
      {
        title: 'Exhaustive column mapping checked by rustc.',
        description:
          'Adding a filter, sort key, or related_filter to Book adds a variant to BookFilterable. The compiler rejects the build until book_column maps it.',
        href: '/docs/data/filters-and-sorting',
        linkLabel: 'Learn about filters and sorting',
        filename: 'src/book/mapper/mod.rs',
        badge: 'Mapper',
        lang: 'rust',
        code: `pub fn book_column(prop: BookFilterable) -> SimpleExpr {
    match prop {
        BookFilterable::Title => entity::Column::Title.into_simple_expr(),
        BookFilterable::Price => entity::Column::Price.into_simple_expr(),
        BookFilterable::Summary => entity::Column::Summary.into_simple_expr(),
        BookFilterable::PublishedYear => entity::Column::PublishedYear.into_simple_expr(),
        BookFilterable::Author => entity::Column::AuthorId.into_simple_expr(),
        BookFilterable::PublishedAt => entity::Column::PublishedAt.into_simple_expr(),
        BookFilterable::AuthorName => author::entity::Column::Name.into_simple_expr(),
    }
}`,
      },
      {
        title: 'Typed IRIs, embedded resources, and subresources.',
        description:
          'Iri<Author> parses and validates canonical resource paths like /api/authors/{id}. Processors verify foreign targets explicitly with ensure_iri_exists.',
        href: '/docs/data/relations-and-subresources',
        linkLabel: 'Read the relations guide',
        filename: 'src/book/processor/create.rs',
        badge: 'Processor',
        lang: 'rust',
        code: `#[processor(db: DatabaseConnection)]
impl Processor<Book> for CreateBookProcessor {
    async fn process(
        &self,
        book: Book,
        _ctx: &ProcessContext<Book>,
    ) -> Result<Option<Book>, ApiError> {
        ensure_iri_exists::<author::entity::Entity, _, _>(
            &book.author,
            &self.db,
            "author",
        )
        .await?;

        let saved = entity::ActiveModel {
            id: Set(Uuid::now_v7()),
            title: Set(book.title),
            price: Set(book.price),
            author_id: Set(*book.author.id()),
            published_at: Set(Utc::now()),
            ..Default::default()
        }
        .insert(&self.db)
        .await
        .into_api_error()?;

        Ok(Some(to_book(saved)))
    }
}`,
      },
    ],
  },
  {
    id: 'hypermedia',
    title: 'Hydra hypermedia and OpenAPI from one derive.',
    lead: 'Register your resources once on App to expose JSON-LD contexts, Hydra documentation, OpenAPI 3.1, and interactive explorers.',
    items: [
      {
        title: 'Automatic Entrypoint, contexts, and Hydra docs.',
        description:
          'App wires /api, /api/contexts/{Resource}, /api/docs.jsonld, /api/docs.json, Swagger UI, ReDoc, and Scalar from the same compile-time metadata.',
        href: '/docs/hypermedia/jsonld-and-hydra',
        linkLabel: 'Explore JSON-LD and Hydra',
        filename: 'src/lib.rs',
        badge: 'App builder',
        lang: 'rust',
        code: `App::new()
    .prefix("/api")
    .authenticator(JwtAuthenticator::new(jwt_secret))
    .hook(TracingLifecycleHook)
    .state(db.clone())
    .resource::<Author>()
    .resource::<Book>()
    .resource::<Review>()
    .resource::<FeaturedQuote>()
    .openapi_info(
        OpenApiInfo::new("Bookstore API", VERSION)
            .with_description("Reference JSON-LD / Hydra API built with Veyrheim.")
            .with_bearer_jwt_auth("bearerAuth"),
    )
    .docs("/docs")
    .redoc("/redoc")
    .scalar("/scalar")
    .build()`,
      },
      {
        title: 'Typed TypeScript clients from OpenAPI 3.1.',
        description:
          'Run veyrheim generate:ts against your project binary, a running server, or an OpenAPI file to emit typed interfaces and a fetch client.',
        href: '/docs/hypermedia/openapi-and-uis',
        linkLabel: 'Read the OpenAPI guide',
        filename: 'frontend/src/books.ts',
        badge: 'SDK codegen',
        lang: 'ts',
        code: `// Generated via: veyrheim generate:ts -i http://127.0.0.1:3000/api/docs.json -o src/api.ts --client-name BookstoreClient
import { BookstoreClient } from "./api";

const api = new BookstoreClient({
  baseUrl: "https://api.example.com",
});

const page = await api.getBookCollection({
  "order[title]": "asc",
  itemsPerPage: 30,
});

for (const book of page["hydra:member"]) {
  console.log(book["@id"], book.title, book.price);
}`,
      },
    ],
  },
  {
    id: 'security',
    title: 'Compile-time security and request pipelines.',
    lead: 'Protect operations and individual fields with parsed security expressions, custom voters, and typed custom processors.',
    items: [
      {
        title: 'Security expressions, voters, and field redaction.',
        description:
          'Attach security expressions to operations or fields. Expressions parse at compile time, and unauthorized fields are omitted from the JSON-LD payload.',
        href: '/docs/production/security',
        linkLabel: 'Read the security guide',
        filename: 'src/quote/mod.rs',
        badge: 'Security',
        lang: 'rust',
        code: `#[derive(ApiResource, Default, Clone, Debug)]
#[api(
    short_name = "FeaturedQuote",
    path = "/api/quotes",
    types = ["https://schema.org/Quotation"],
    operations(
        get(provider = FeaturedQuoteItemProvider),
        get_collection(provider = FeaturedQuoteCollectionProvider),
    ),
)]
pub struct FeaturedQuote {
    #[api(read, identifier)]
    pub id: String,

    #[api(read, iri = "https://schema.org/text")]
    pub text: String,

    #[api(read)]
    pub attribution: String,

    #[api(read, security = "is_granted('ROLE_ADMIN')")]
    pub curated_by: String,
}`,
      },
      {
        title: 'Custom operations and lifecycle hooks.',
        description:
          'Model domain actions like discounts or state transitions with dedicated input and output DTOs, per-operation security, and explicit status codes.',
        href: '/docs/core/operations',
        linkLabel: 'Explore custom operations',
        filename: 'src/book/mod.rs',
        badge: 'Custom op',
        lang: 'rust',
        code: `custom(
    name = "apply_discount",
    method = "POST",
    path = "/api/books/{id}/discount",
    provider = BookItemProvider,
    processor = ApplyBookDiscountProcessor,
    input = DiscountInput,
    output = DiscountOutput,
    security = "is_granted('ROLE_ADMIN')",
    security_message = "Administrator role required to apply catalog discounts.",
    status = 200,
)`,
      },
    ],
  },
  {
    id: 'caching',
    title: 'Built-in HTTP caching and IRI invalidation.',
    lead: 'Declare cache policies directly on each resource contract. Veyrheim computes ETags, serves 304 responses, and purges reverse proxies on writes.',
    items: [
      {
        title: 'Strong SHA-256 ETags and Cache-Tags.',
        description:
          'Enable ETag hashing, Cache-Control directives, Vary headers, and Cache-Tags headers on any resource without writing custom middleware.',
        href: '/docs/production/caching',
        linkLabel: 'Read the HTTP caching guide',
        filename: 'src/book/mod.rs',
        badge: 'Cache policy',
        lang: 'rust',
        code: `#[api(
    short_name = "Book",
    path = "/api/books",
    cache(
        max_age = 30,
        shared_max_age = 120,
        stale_while_revalidate = 60,
        public = true,
        vary = ["Accept", "Authorization"],
        etag = true,
    ),
)]
pub struct Book {
    // Responses emit ETag, Cache-Control, Vary, and Cache-Tags headers.
    // Conditional If-None-Match requests return 304 Not Modified.
}`,
      },
      {
        title: 'Automatic proxy purging on writes.',
        description:
          'Attach a CachePurger such as VarnishBanPurger to App. Every POST, PUT, PATCH, or DELETE invalidates the affected item IRI and its collection tags.',
        href: '/docs/production/caching#automatic-iri-cache-invalidation',
        linkLabel: 'Configure IRI invalidation',
        filename: 'src/lib.rs',
        badge: 'Purger',
        lang: 'rust',
        code: `use veyrheim::cache::VarnishBanPurger;

let purger = VarnishBanPurger::new(vec!["http://varnish:6081".to_owned()])
    .with_ban_header("Veyrheim-Ban-Regex");

let app = App::new()
    .prefix("/api")
    .state(db.clone())
    .resource::<Book>()
    .cache_purger(purger)
    .build()?;`,
      },
    ],
  },
  {
    id: 'testing',
    title: 'Declarative validation and in-process testing.',
    lead: 'Validate write DTOs with garde and run full-pipeline integration tests with TestClient without binding a network port.',
    items: [
      {
        title: 'Field rules and validation groups with garde.',
        description:
          'Annotate resource fields with garde constraints. Invalid payloads return 422 Unprocessable Entity with structured Hydra ConstraintViolation entries.',
        href: '/docs/data/validation',
        linkLabel: 'Read the validation guide',
        filename: '422 Unprocessable Entity',
        badge: 'ConstraintViolation',
        lang: 'json',
        code: `{
  "@context": "/api/contexts/ConstraintViolation",
  "@id": "/validation_errors/constraint_violation",
  "@type": "ConstraintViolation",
  "title": "An error occurred",
  "detail": "title: length is lower than 1",
  "status": 422,
  "type": "/validation_errors/constraint_violation",
  "violations": [
    {
      "propertyPath": "title",
      "message": "length is lower than 1"
    }
  ]
}`,
      },
      {
        title: 'Full pipeline assertions with zero network sockets.',
        description:
          'TestClient::from_app drives your real router in memory, checking status codes, JSON-LD envelopes, headers, and JSON Schema Draft 2020-12 conformance.',
        href: '/docs/tooling/testing',
        linkLabel: 'Read the testing guide',
        filename: 'tests/books_test.rs',
        badge: 'TestClient',
        lang: 'rust',
        code: `#[tokio::test]
async fn creates_and_fetches_a_book() {
    let db = veyrheim::orm::connect("sqlite://target/test_books.sqlite?mode=rwc").await.unwrap();
    let app = my_api::build_app(db).unwrap();
    let client = TestClient::from_app(app);

    let res = client
        .post(
            "/api/books",
            &json!({
                "title": "Dune",
                "price": "19.99",
                "published_year": 1965,
                "author": author_iri,
            }),
        )
        .await;

    res.assert_created()
        .assert_jsonld_content_type()
        .assert_matches_resource_schema::<Book>();
}`,
      },
    ],
  },
];

export const PROJECT_SLICE_ENTRIES: readonly ProjectTreeEntry[] = [
  { path: 'acme-api/', note: 'Generated with veyrheim new', depth: 0, kind: 'dir' },
  { path: 'src/book/', note: 'Vertical resource slice', depth: 1, kind: 'dir' },
  { path: 'mod.rs', note: 'Pure #[derive(ApiResource)] contract', depth: 2, kind: 'file' },
  { path: 'entity/', note: 'ORM model & table definition', depth: 2, kind: 'dir' },
  { path: 'mapper/', note: 'Exhaustive Filterable column mapping', depth: 2, kind: 'dir' },
  { path: 'provider/', note: 'Item & collection read providers', depth: 2, kind: 'dir' },
  { path: 'processor/', note: 'Create, update & delete processors', depth: 2, kind: 'dir' },
  { path: 'migrations/', note: 'SQLite, PostgreSQL, and MySQL SQL migrations', depth: 1, kind: 'dir' },
  { path: '0001_create_books.sql', note: 'SQL migration from veyrheim migrations:diff', depth: 2, kind: 'file' },
  { path: 'compose.yaml', note: 'Optional PostgreSQL 17 or MySQL 8.4 container', depth: 1, kind: 'file' },
  { path: 'tests/api_test.rs', note: 'In-process TestClient suite', depth: 1, kind: 'file' },
  { path: 'veyrheim.dev/llms.txt', note: 'Static agent-ready docs index', depth: 0, kind: 'external' },
];

export const BENCHMARK_METRICS: readonly BenchmarkMetric[] = [
  {
    workload: 'Single JSON-LD item',
    route: 'GET /items/{id}',
    delta: '+0.64 µs',
    veyrheimUs: 1.9,
    rawUs: 1.26,
    summary:
      'Includes RFC 9110 Accept negotiation, security and hook checks, ItemProvider dispatch, ReadDto JSON-LD envelope, and Hydra Link header.',
  },
  {
    workload: 'Paginated Hydra collection (30 items)',
    route: 'GET /items?page=1&itemsPerPage=30',
    delta: '-0.33 µs',
    veyrheimUs: 21.72,
    rawUs: 22.05,
    summary:
      'Includes query parsing, filter and sort extraction, CollectionProvider dispatch, 30-item normalization, hydra:view, and hydra:search.',
  },
  {
    workload: 'Validated resource creation',
    route: 'POST /items',
    delta: '+0.66 µs',
    veyrheimUs: 3.08,
    rawUs: 2.42,
    summary:
      'Includes Content-Type validation, WriteDto deserialization, garde validation, Processor dispatch, 201 Created, Location, and Hydra Link headers.',
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Why is JSON-LD and Hydra the only wire format?',
    answer:
      'Standardizing on JSON-LD and Hydra lets Veyrheim generate canonical IRIs, @context documents, collection pagination links, and IRI search templates without per-endpoint boilerplate or format drift.',
  },
  {
    question: 'Why can I not put ORM or table attributes on an ApiResource?',
    answer:
      'Keeping persistence attributes off your resource struct protects your public API contract from database refactors. Providers, processors, and mappers own the translation explicitly, and you can back a resource with SQL, Redis, gRPC, or in-memory data.',
  },
  {
    question: 'Which databases and ORMs does Veyrheim support?',
    answer:
      'Veyrheim core has zero ORM dependency. The optional `orm` feature (`veyrheim::orm`) provides SeaORM helpers for PostgreSQL, MySQL, and SQLite, and any provider or processor can use SQLx, Diesel, or custom clients directly.',
  },
  {
    question: 'How does compile-time safety catch API bugs before production?',
    answer:
      'The ApiResource macro generates typed ReadDto, WriteDto, and Filterable enums, parses security expressions, and checks operation handler signatures during cargo check. Startup validation in App::build verifies that every required state and handler is registered.',
  },
  {
    question: 'Can I use Veyrheim with React, Vue, or TypeScript frontends?',
    answer:
      'Yes. Every Veyrheim server exposes an OpenAPI 3.1 schema and JSON-LD responses. Run veyrheim generate:ts to emit typed TypeScript models and a fetch client, or consume the Hydra links directly.',
  },
  {
    question: 'What license and Rust version does Veyrheim require?',
    answer:
      'Veyrheim is released under the MIT License and targets a minimum supported Rust version (MSRV) of Rust 1.94.',
  },
];
