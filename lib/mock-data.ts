// Mock data for the RAGly application

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  sources?: Source[]
  codeBlocks?: CodeBlockData[]
}

export interface Source {
  file: string
  startLine: number
  endLine: number
  preview: string
}

export interface CodeBlockData {
  language: string
  code: string
  file?: string
}

export interface ChatSession {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

// Pre-defined chat conversations
export const mockChats: Record<string, ChatSession> = {
  "chat-1": {
    id: "chat-1",
    title: "Authentication system",
    createdAt: new Date(Date.now() - 2 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 1000),
    messages: [
      {
        id: "msg-1",
        role: "assistant",
        content:
          "Hello! I'm RAGly, your AI-powered codebase assistant. I have indexed your repository and I'm ready to help you understand any part of the code. Ask me anything about your codebase!",
        timestamp: new Date(Date.now() - 10 * 60 * 1000),
      },
      {
        id: "msg-2",
        role: "user",
        content: "How does the authentication system work in this project?",
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
      },
      {
        id: "msg-3",
        role: "assistant",
        content:
          "The authentication system in this project uses a JWT-based approach with secure HTTP-only cookies. Here's how it works:\n\n**1. User Login Flow**\nWhen a user submits their credentials, the `authenticateUser` function validates them against the database and generates a JWT token.\n\n**2. Token Management**\nThe token is stored in an HTTP-only cookie to prevent XSS attacks. The `AuthMiddleware` class handles token verification on protected routes.\n\n**3. Session Handling**\nThe `SessionManager` class maintains user sessions and handles automatic token refresh before expiration.",
        timestamp: new Date(Date.now() - 4 * 60 * 1000),
        sources: [
          {
            file: "src/auth/authenticator.py",
            startLine: 45,
            endLine: 78,
            preview: "def authenticate_user(email: str, password: str) -> Optional[User]:",
          },
          { file: "src/middleware/auth_middleware.py", startLine: 12, endLine: 34, preview: "class AuthMiddleware:" },
          { file: "src/session/session_manager.py", startLine: 8, endLine: 42, preview: "class SessionManager:" },
        ],
        codeBlocks: [
          {
            language: "python",
            file: "src/auth/authenticator.py",
            code: `def authenticate_user(email: str, password: str) -> Optional[User]:
    """
    Validates user credentials and returns a User object if valid.
    Implements rate limiting and account lockout protection.
    """
    user = db.query(User).filter(User.email == email).first()
    
    if not user or not verify_password(password, user.hashed_password):
        log_failed_attempt(email)
        return None
    
    # Generate JWT token with 24h expiration
    token = create_access_token(
        data={"sub": user.id, "email": user.email},
        expires_delta=timedelta(hours=24)
    )
    
    return UserWithToken(user=user, access_token=token)`,
          },
        ],
      },
    ],
  },
  "chat-2": {
    id: "chat-2",
    title: "Payment gateway",
    createdAt: new Date(Date.now() - 15 * 60 * 1000),
    updatedAt: new Date(Date.now() - 15 * 60 * 1000),
    messages: [
      {
        id: "msg-1",
        role: "assistant",
        content: "Hello! I'm RAGly. How can I help you understand your codebase today?",
        timestamp: new Date(Date.now() - 20 * 60 * 1000),
      },
      {
        id: "msg-2",
        role: "user",
        content: "Explain the payment gateway integration",
        timestamp: new Date(Date.now() - 18 * 60 * 1000),
      },
      {
        id: "msg-3",
        role: "assistant",
        content:
          "The payment gateway integration uses Stripe as the primary payment processor. Here's an overview:\n\n**1. Payment Intent Creation**\nWhen a user initiates checkout, the `create_payment_intent` function creates a Stripe PaymentIntent with the order amount and currency.\n\n**2. Webhook Handling**\nThe `StripeWebhookHandler` class processes webhook events for payment confirmation, failures, and refunds.\n\n**3. Order Processing**\nSuccessful payments trigger the `OrderProcessor` to update inventory and send confirmation emails.",
        timestamp: new Date(Date.now() - 16 * 60 * 1000),
        sources: [
          {
            file: "src/payments/stripe_client.py",
            startLine: 22,
            endLine: 58,
            preview: "def create_payment_intent(amount: int, currency: str):",
          },
          {
            file: "src/payments/webhook_handler.py",
            startLine: 15,
            endLine: 89,
            preview: "class StripeWebhookHandler:",
          },
          { file: "src/orders/processor.py", startLine: 45, endLine: 120, preview: "class OrderProcessor:" },
        ],
        codeBlocks: [
          {
            language: "python",
            file: "src/payments/stripe_client.py",
            code: `def create_payment_intent(amount: int, currency: str = "usd") -> PaymentIntent:
    """
    Creates a Stripe PaymentIntent for processing payments.
    Amount should be in cents (e.g., $10.00 = 1000).
    """
    try:
        intent = stripe.PaymentIntent.create(
            amount=amount,
            currency=currency,
            automatic_payment_methods={"enabled": True},
            metadata={"integration": "ragly_checkout"}
        )
        return PaymentIntent(
            id=intent.id,
            client_secret=intent.client_secret,
            status=intent.status
        )
    except stripe.error.StripeError as e:
        logger.error(f"Stripe error: {e}")
        raise PaymentError(str(e))`,
          },
        ],
      },
    ],
  },
  "chat-3": {
    id: "chat-3",
    title: "User validation",
    createdAt: new Date(Date.now() - 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 60 * 60 * 1000),
    messages: [
      {
        id: "msg-1",
        role: "assistant",
        content: "Hello! Ready to help you explore your codebase.",
        timestamp: new Date(Date.now() - 65 * 60 * 1000),
      },
      {
        id: "msg-2",
        role: "user",
        content: "Where is the user validation logic?",
        timestamp: new Date(Date.now() - 62 * 60 * 1000),
      },
      {
        id: "msg-3",
        role: "assistant",
        content:
          "User validation is handled across multiple layers:\n\n**1. Input Validation**\nThe `UserValidator` class in `src/validators/user_validator.py` handles input sanitization and format validation using Pydantic models.\n\n**2. Business Rules**\nThe `UserService` class enforces business rules like unique email constraints and password strength requirements.\n\n**3. Database Constraints**\nAdditional validation is enforced at the database level through SQLAlchemy model constraints.",
        timestamp: new Date(Date.now() - 60 * 60 * 1000),
        sources: [
          { file: "src/validators/user_validator.py", startLine: 10, endLine: 45, preview: "class UserValidator:" },
          { file: "src/services/user_service.py", startLine: 30, endLine: 75, preview: "class UserService:" },
        ],
      },
    ],
  },
  "chat-4": {
    id: "chat-4",
    title: "Router configuration",
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    messages: [
      {
        id: "msg-1",
        role: "assistant",
        content: "Hello! How can I assist you today?",
        timestamp: new Date(Date.now() - 3.5 * 60 * 60 * 1000),
      },
      {
        id: "msg-2",
        role: "user",
        content: "Help me understand the router configuration",
        timestamp: new Date(Date.now() - 3.2 * 60 * 60 * 1000),
      },
      {
        id: "msg-3",
        role: "assistant",
        content:
          "The routing system uses FastAPI's router architecture:\n\n**1. Main Router**\nThe `main.py` file sets up the FastAPI application and includes all sub-routers from the `routers/` directory.\n\n**2. API Versioning**\nRoutes are organized by version (`/api/v1/`, `/api/v2/`) using router prefixes.\n\n**3. Middleware Integration**\nAuthentication and rate limiting middleware are applied globally, with specific overrides per route.",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        sources: [
          { file: "src/main.py", startLine: 15, endLine: 45, preview: "app = FastAPI(title='RAGly API')" },
          {
            file: "src/routers/__init__.py",
            startLine: 1,
            endLine: 25,
            preview: "from .users import router as users_router",
          },
        ],
      },
    ],
  },
  "chat-5": {
    id: "chat-5",
    title: "Database schema",
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    messages: [
      {
        id: "msg-1",
        role: "assistant",
        content: "Hello! I'm here to help you navigate your code.",
        timestamp: new Date(Date.now() - 24.5 * 60 * 60 * 1000),
      },
      {
        id: "msg-2",
        role: "user",
        content: "Give me an overview of the database schema",
        timestamp: new Date(Date.now() - 24.2 * 60 * 60 * 1000),
      },
      {
        id: "msg-3",
        role: "assistant",
        content:
          "The database uses PostgreSQL with SQLAlchemy ORM. Here's the schema overview:\n\n**Core Tables:**\n- `users` - User accounts with auth info\n- `sessions` - Active user sessions\n- `orders` - E-commerce orders\n- `products` - Product catalog\n- `payments` - Payment transactions\n\n**Relationships:**\n- Users have many Orders (1:N)\n- Orders have many OrderItems (1:N)\n- Products have many OrderItems (1:N)",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        sources: [
          { file: "src/models/user.py", startLine: 8, endLine: 35, preview: "class User(Base):" },
          { file: "src/models/order.py", startLine: 10, endLine: 42, preview: "class Order(Base):" },
          { file: "src/models/product.py", startLine: 8, endLine: 30, preview: "class Product(Base):" },
        ],
      },
    ],
  },
}

// Default new chat template
export const createNewChat = (id: string): ChatSession => ({
  id,
  title: "New conversation",
  createdAt: new Date(),
  updatedAt: new Date(),
  messages: [
    {
      id: "msg-welcome",
      role: "assistant",
      content:
        "Hello! I'm RAGly, your AI-powered codebase assistant. I have indexed your repository and I'm ready to help you understand any part of the code. What would you like to know?",
      timestamp: new Date(),
    },
  ],
})

// Suggested queries for the chat interface
export const suggestedQueries = [
  "Where is the payment gateway integration?",
  "How does the caching system work?",
  "Explain the database schema",
  "Show me the API rate limiting logic",
  "How is authentication handled?",
  "What testing patterns are used?",
]

// File explorer mock data
export interface FileNode {
  id: string
  name: string
  type: "file" | "folder"
  children?: FileNode[]
  language?: string
  lines?: number
}

export const fileTree: FileNode[] = [
  {
    id: "src",
    name: "src",
    type: "folder",
    children: [
      {
        id: "src-auth",
        name: "auth",
        type: "folder",
        children: [
          { id: "src-auth-init", name: "__init__.py", type: "file", language: "python", lines: 15 },
          { id: "src-auth-authenticator", name: "authenticator.py", type: "file", language: "python", lines: 120 },
          { id: "src-auth-jwt", name: "jwt_handler.py", type: "file", language: "python", lines: 85 },
          { id: "src-auth-permissions", name: "permissions.py", type: "file", language: "python", lines: 65 },
        ],
      },
      {
        id: "src-middleware",
        name: "middleware",
        type: "folder",
        children: [
          { id: "src-middleware-init", name: "__init__.py", type: "file", language: "python", lines: 8 },
          { id: "src-middleware-auth", name: "auth_middleware.py", type: "file", language: "python", lines: 95 },
          { id: "src-middleware-rate", name: "rate_limiter.py", type: "file", language: "python", lines: 75 },
        ],
      },
      {
        id: "src-models",
        name: "models",
        type: "folder",
        children: [
          { id: "src-models-init", name: "__init__.py", type: "file", language: "python", lines: 12 },
          { id: "src-models-user", name: "user.py", type: "file", language: "python", lines: 85 },
          { id: "src-models-order", name: "order.py", type: "file", language: "python", lines: 110 },
          { id: "src-models-product", name: "product.py", type: "file", language: "python", lines: 72 },
        ],
      },
      {
        id: "src-payments",
        name: "payments",
        type: "folder",
        children: [
          { id: "src-payments-init", name: "__init__.py", type: "file", language: "python", lines: 10 },
          { id: "src-payments-stripe", name: "stripe_client.py", type: "file", language: "python", lines: 145 },
          { id: "src-payments-webhook", name: "webhook_handler.py", type: "file", language: "python", lines: 180 },
        ],
      },
      {
        id: "src-routers",
        name: "routers",
        type: "folder",
        children: [
          { id: "src-routers-init", name: "__init__.py", type: "file", language: "python", lines: 25 },
          { id: "src-routers-users", name: "users.py", type: "file", language: "python", lines: 95 },
          { id: "src-routers-products", name: "products.py", type: "file", language: "python", lines: 120 },
          { id: "src-routers-orders", name: "orders.py", type: "file", language: "python", lines: 150 },
        ],
      },
      { id: "src-main", name: "main.py", type: "file", language: "python", lines: 85 },
      { id: "src-config", name: "config.py", type: "file", language: "python", lines: 45 },
    ],
  },
  {
    id: "tests",
    name: "tests",
    type: "folder",
    children: [
      { id: "tests-conftest", name: "conftest.py", type: "file", language: "python", lines: 65 },
      { id: "tests-auth", name: "test_auth.py", type: "file", language: "python", lines: 120 },
      { id: "tests-payments", name: "test_payments.py", type: "file", language: "python", lines: 95 },
    ],
  },
  { id: "requirements", name: "requirements.txt", type: "file", lines: 25 },
  { id: "readme", name: "README.md", type: "file", language: "markdown", lines: 150 },
  { id: "dockerfile", name: "Dockerfile", type: "file", language: "dockerfile", lines: 35 },
]

// Vector store statistics
export interface VectorStats {
  totalChunks: number
  totalFiles: number
  languages: { name: string; count: number; percentage: number }[]
  recentIndexing: { file: string; chunks: number; time: string }[]
}

export const vectorStats: VectorStats = {
  totalChunks: 12432,
  totalFiles: 156,
  languages: [
    { name: "Python", count: 8540, percentage: 68.7 },
    { name: "TypeScript", count: 2180, percentage: 17.5 },
    { name: "Markdown", count: 890, percentage: 7.2 },
    { name: "JSON", count: 520, percentage: 4.2 },
    { name: "Other", count: 302, percentage: 2.4 },
  ],
  recentIndexing: [
    { file: "src/auth/authenticator.py", chunks: 24, time: "2m ago" },
    { file: "src/payments/stripe_client.py", chunks: 32, time: "5m ago" },
    { file: "src/models/user.py", chunks: 18, time: "12m ago" },
    { file: "src/routers/orders.py", chunks: 28, time: "15m ago" },
    { file: "tests/test_auth.py", chunks: 22, time: "20m ago" },
  ],
}

// Pipeline status
export interface PipelineStage {
  id: string
  name: string
  status: "completed" | "running" | "pending" | "error"
  progress?: number
  details: string
  duration?: string
}

export const pipelineStages: PipelineStage[] = [
  { id: "watch", name: "File Watcher", status: "running", details: "Monitoring 156 files for changes" },
  { id: "parse", name: "Code Parser", status: "completed", details: "AST parsing with Tree-sitter", duration: "2.3s" },
  { id: "chunk", name: "Semantic Chunker", status: "completed", details: "12,432 chunks generated", duration: "4.1s" },
  {
    id: "embed",
    name: "Embedding Generator",
    status: "completed",
    details: "all-MiniLM-L6-v2 model",
    duration: "18.5s",
  },
  { id: "store", name: "Vector Store", status: "completed", details: "ChromaDB indexed", duration: "1.2s" },
]

// Notifications
export interface Notification {
  id: string
  type: "info" | "success" | "warning" | "error"
  title: string
  message: string
  time: string
  read: boolean
}

export const notifications: Notification[] = [
  {
    id: "n1",
    type: "success",
    title: "Index Updated",
    message: "Repository re-indexed with 156 new chunks",
    time: "2m ago",
    read: false,
  },
  {
    id: "n2",
    type: "info",
    title: "New Feature",
    message: "Multi-repository support is now available",
    time: "1h ago",
    read: false,
  },
  {
    id: "n3",
    type: "warning",
    title: "Rate Limit Warning",
    message: "Approaching OpenAI API rate limit",
    time: "3h ago",
    read: true,
  },
  {
    id: "n4",
    type: "success",
    title: "Backup Complete",
    message: "Vector database backed up successfully",
    time: "Yesterday",
    read: true,
  },
]

// User profile
export interface UserProfile {
  name: string
  email: string
  avatar?: string
  role: string
  repositories: number
  totalQueries: number
  joinDate: string
}

export const userProfile: UserProfile = {
  name: "Alex Developer",
  email: "alex@example.com",
  role: "Pro User",
  repositories: 3,
  totalQueries: 247,
  joinDate: "December 2024",
}

// Settings
export interface Settings {
  theme: "light" | "dark" | "system"
  language: string
  model: string
  chunkSize: number
  topK: number
  autoIndex: boolean
  notifications: boolean
}

export const defaultSettings: Settings = {
  theme: "dark",
  language: "en",
  model: "gpt-4",
  chunkSize: 512,
  topK: 5,
  autoIndex: true,
  notifications: true,
}
