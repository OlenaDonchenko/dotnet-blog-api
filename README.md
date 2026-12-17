# DevNotes — Full-Stack Blog Application

![.NET](https://img.shields.io/badge/.NET-10-512BD4)
![CSharp](https://img.shields.io/badge/C%23-Backend-512BD4)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4)
![SQLite](https://img.shields.io/badge/SQLite-Database-003B57)
![Figma](https://img.shields.io/badge/Figma-UI%2FUX-F24E1E)

## Project Overview

DevNotes is a full-stack blog application where users can share
their knowledge, ideas, and experience in technology, design,
and learning.

The application allows users to create profiles, publish posts,
organize content by categories, search and filter posts,
and view blog statistics.

The project covers the complete development process:
backend development, database design, UI/UX design,
frontend development, and API integration.

This individual project was developed as part of the
Software Engineering & AI program at WBS Coding School.

## Application Preview

![DevNotes Homepage](screenshots/home.png)

_DevNotes — Full-Stack Blog Application designed and developed by Olena Donchenko._

## Main Features

### User Management

- Create user profiles
- View author profiles
- Edit user information
- Delete user profiles
- View posts published by each author
- Automatically delete related posts when a user is deleted

### Post Management

- Create, read, update, and delete posts (CRUD)
- Assign posts to authors and categories
- View individual post details
- Display publication dates
- Confirm destructive actions before deletion

### Search and Filtering

- Keyword search by title and content
- Case-insensitive search
- Filtering by category
- Filtering by date range
- Combined search and filtering
- Reset filters

### Statistics and Reports

- Total number of posts
- Number of active authors
- Number of categories used
- Publishing activity charts
- Category distribution charts
- Daily statistics
- Date range reports
- Top three categories by post count

### Technical Features

- Persistent SQLite database
- Automatic database migrations in development
- Initial seed data
- DTO validation
- Dependency Injection
- Global exception handling
- ProblemDetails error responses
- Event-driven logging
- OpenAPI documentation
- Interactive Scalar API reference
- CORS configuration
- Reusable React components
- Client-side routing
- Form validation
- Server state management
- Loading and error states
- Custom 404 page
- Responsive interface
- Button hover animations

## Technology Stack

### Backend

| Technology            | Purpose                     |
| --------------------- | --------------------------- |
| C#                    | Programming language        |
| .NET 10               | Application platform        |
| ASP.NET Core          | Web API framework           |
| Minimal APIs          | REST API endpoints          |
| Entity Framework Core | Object-relational mapping   |
| SQLite                | Persistent database         |
| LINQ                  | Data querying and filtering |
| OpenAPI               | API documentation           |
| Scalar                | Interactive API reference   |
| Bruno                 | Manual API testing          |

### Frontend

| Technology      | Purpose                           |
| --------------- | --------------------------------- |
| React           | User interface development        |
| TypeScript      | Type-safe programming             |
| Vite            | Development server and build tool |
| Tailwind CSS    | Styling and responsive layout     |
| React Router    | Client-side navigation            |
| TanStack Query  | Server state and caching          |
| React Hook Form | Form management and validation    |
| Fetch API       | HTTP requests                     |
| Lucide React    | Interface icons                   |

### Design and Development Tools

| Tool               | Purpose                      |
| ------------------ | ---------------------------- |
| Figma              | UI/UX design and prototyping |
| Visual Studio Code | Code development             |
| Git                | Version control              |
| GitHub             | Source code repository       |
| ESLint             | Frontend code quality        |

## Development Process

```mermaid
flowchart LR
    A[Project Planning] --> B[Backend Development]
    B --> C[UI/UX Design]
    C --> D[Frontend Development]
    D --> E[API Integration]
    E --> F[Testing]
```

## Project Structure

```text
dotnet-blog-api/
├── BlogApi/
│   ├── Data/
│   ├── Dtos/
│   │   ├── Users/
│   │   ├── Posts/
│   │   ├── Categories/
│   │   └── Reports/
│   ├── Endpoints/
│   ├── Errors/
│   ├── Events/
│   ├── Filters/
│   ├── Migrations/
│   ├── Models/
│   ├── Services/
│   ├── Properties/
│   ├── Program.cs
│   ├── appsettings.json
│   └── BlogApi.csproj
│
├── BlogClient/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.ts
│
├── .gitignore
├── BlogApi.slnx
├── dotnet-tools.json
├── global.json
└── README.md
```

## Full-Stack Architecture

```mermaid
flowchart TD
    A[User Interface] --> B[React and TypeScript]
    B --> C[Custom Hooks and TanStack Query]
    C --> D[API Client]
    D <-->|HTTP and JSON| E[ASP.NET Core Minimal API]
    E --> F[Service Layer]
    F --> G[Entity Framework Core]
    G --> H[(SQLite Database)]
```

The frontend communicates with the backend through HTTP requests.
The backend processes requests, applies business logic,
and manages persistent data.

The API returns JSON responses, which are displayed
in the React interface.

## Backend Architecture

The backend uses a layered architecture with
separation of responsibilities.

```mermaid
flowchart TD
    A[HTTP Request] --> B[API Endpoints]
    B --> C[DTOs and Validation]
    C --> D[Service Layer]
    D --> E[Entity Framework Core]
    E --> F[(SQLite Database)]
```

- Models represent database entities.
- DTOs define request and response data.
- Endpoints handle HTTP requests and responses.
- Services contain business logic.
- Data contains database configuration and seed data.
- Errors handle application exceptions.
- Events provide event-driven logging.
- Filters validate endpoint parameters.
- Migrations manage database schema changes.

Dependency Injection connects application services
and supports separation of responsibilities.

## Database

The application uses SQLite with Entity Framework Core.

### Entities and Relationships

```mermaid
erDiagram
    USER ||--o{ POST : publishes
    CATEGORY ||--o{ POST : contains

    USER {
        Guid Id PK
        string Name
        string Email
        DateTimeOffset CreatedAt
    }

    POST {
        Guid Id PK
        Guid UserId FK
        Guid CategoryId FK
        string Title
        string Content
        DateTimeOffset PublishedAt
    }

    CATEGORY {
        Guid Id PK
        string Name
    }
```

### Database Rules

- Each post belongs to one user.
- Each post belongs to one category.
- A user can publish multiple posts.
- A category can contain multiple posts.
- User email addresses must be unique.
- Category names must be unique.
- Deleting a user also deletes their posts.
- Categories referenced by posts cannot be deleted.

### Seed Data

The database includes initial demonstration data.

Available categories:

- Technology
- Design
- Travel
- Lifestyle
- Education
- Artificial Intelligence

## API Endpoints

The API provides 14 endpoints organized into four groups.

### Users

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| GET    | /users            | Get all users     |
| GET    | /users/{id}       | Get a user by ID  |
| POST   | /users            | Create a user     |
| PUT    | /users/{id}       | Update a user     |
| DELETE | /users/{id}       | Delete a user     |
| GET    | /users/{id}/posts | Get posts by user |

### Posts

| Method | Endpoint    | Description      |
| ------ | ----------- | ---------------- |
| GET    | /posts      | Get all posts    |
| GET    | /posts/{id} | Get a post by ID |
| POST   | /posts      | Create a post    |
| PUT    | /posts/{id} | Update a post    |
| DELETE | /posts/{id} | Delete a post    |

### Categories

| Method | Endpoint    | Description        |
| ------ | ----------- | ------------------ |
| GET    | /categories | Get all categories |

### Reports

| Method | Endpoint       | Description                     |
| ------ | -------------- | ------------------------------- |
| GET    | /reports       | Get statistics for a date range |
| GET    | /reports/daily | Get daily statistics            |

## Search and Filtering

The posts endpoint supports optional query parameters.

| Parameter  | Description                |
| ---------- | -------------------------- |
| q          | Search by title or content |
| categoryId | Filter by category ID      |
| from       | Start date                 |
| to         | End date                   |

### Search Examples

Search by keyword:

```http
GET /posts?q=design
```

Filter by category:

```http
GET /posts?categoryId={categoryId}
```

Filter by date range:

```http
GET /posts?from=2026-12-01&to=2026-12-16
```

Combine search and filters:

```http
GET /posts?q=design&categoryId={categoryId}&from=2026-12-01&to=2026-12-16
```

Search is case-insensitive.
Date range filters use inclusive UTC calendar dates.

## Reports and Statistics

### Date Range Report

```http
GET /reports?from=2026-12-01&to=2026-12-16
```

The report includes:

- Total number of posts
- Number of active authors
- Number of categories used
- Posts grouped by date
- Posts grouped by category

### Daily Report

```http
GET /reports/daily?date=2026-12-16
```

The daily report includes:

- Selected date
- Total number of posts
- Number of active authors
- Top three categories by post count

Statistics are calculated using LINQ and Entity Framework Core.

The frontend displays statistics using cards,
publishing activity charts, and category distribution charts.

The publishing chart displays dates with published posts.

## Validation and Error Handling

The application uses DTO validation, custom exceptions,
endpoint filters, and a global exception handler.

API errors are returned using the ProblemDetails format.

| Status Code               | Description             |
| ------------------------- | ----------------------- |
| 200 OK                    | Successful request      |
| 201 Created               | Resource created        |
| 204 No Content            | Resource deleted        |
| 400 Bad Request           | Invalid request data    |
| 404 Not Found             | Resource not found      |
| 409 Conflict              | Duplicate email address |
| 500 Internal Server Error | Unexpected server error |

The frontend provides form validation,
error messages, loading indicators,
and confirmation dialogs.

## Event-Driven Logging

The application uses the standard .NET event pattern.

When a new post is successfully saved to the database,
the PostAdded event is raised.

```mermaid
flowchart TD
    A[PostService] --> B[Post saved to database]
    B --> C[PostAdded Event]
    C --> D[PostAddedLogger]
    D --> E[Application Log]
```

This demonstrates communication between a publisher
and a subscriber using EventHandler and EventArgs.

## API Documentation

The API uses OpenAPI and Scalar for interactive documentation.

Scalar provides:

- Endpoint descriptions
- Request and response schemas
- HTTP status codes
- Query and path parameters
- Interactive API testing

## UI/UX Design

The DevNotes interface was designed in Figma
before frontend implementation.

The design focuses on clear navigation,
visual consistency, readability,
and a user-friendly experience.

### Visual Identity

- Custom DevNotes logo
- Purple color palette
- Light interface with dark purple accents
- Full-width hero section
- Consistent header and footer
- Reusable interface components
- Animated primary buttons
- Responsive page layouts

### Color Palette

| Color         | HEX     | Purpose                    |
| ------------- | ------- | -------------------------- |
| Dark Purple   | #241644 | Footer and dark accents    |
| Violet        | #5A35B5 | Primary brand color        |
| Light Purple  | #A05BE9 | Gradients and interactions |
| Pale Lavender | #EEE8FC | Cards and highlights       |
| Background    | #F7F7FB | Main background            |
| White         | #FFFFFF | Cards and forms            |

### Typography

- Playfair Display — main headings
- Source Serif 4 — editorial headings and content
- Inter — interface elements and navigation

## Frontend Architecture

The frontend uses a component-based architecture
with React and TypeScript.

```mermaid
flowchart TD
    A[React Application] --> B[Pages]
    A --> C[Reusable Components]
    A --> D[Forms]
    B --> E[Custom Hooks]
    C --> E
    D --> E
    E --> F[TanStack Query]
    F --> G[API Client]
    G <-->|HTTP and JSON| H[Backend API]
```

- Pages represent application screens.
- Components provide reusable UI elements.
- Layouts define the common page structure.
- Hooks manage queries and mutations.
- API modules communicate with the backend.
- TypeScript interfaces define application data.
- React Hook Form manages forms and validation.
- TanStack Query manages caching and server data updates.

## Frontend Pages

| Page           | Route           |
| -------------- | --------------- |
| Home           | /               |
| Create Post    | /posts/new      |
| Post Details   | /posts/:id      |
| Edit Post      | /posts/:id/edit |
| Authors        | /users          |
| Create Profile | /users/new      |
| Author Profile | /users/:id      |
| Edit Profile   | /users/:id/edit |
| Statistics     | /reports        |
| Not Found      | \*              |

## Getting Started

### Prerequisites

- .NET 10 SDK compatible with global.json
- Node.js compatible with the project's Vite version
- npm
- Git
- Visual Studio Code or another IDE

### 1. Clone the Repository

```bash
git clone https://github.com/OlenaDonchenko/dotnet-blog-api.git
cd dotnet-blog-api
```

### 2. Start the Backend

Open the first terminal in the repository root.

Restore dependencies:

```bash
dotnet restore
```

Restore local .NET tools:

```bash
dotnet tool restore
```

Navigate to the backend project:

```bash
cd BlogApi
```

Build the application:

```bash
dotnet build
```

Start the backend:

```bash
dotnet run
```

The application creates and updates the database
during startup in the development environment.

Initial demonstration data is added to the database.

### 3. Start the Frontend

Open a second terminal in the repository root.

Navigate to the frontend project:

```bash
cd BlogClient
```

Install dependencies:

```bash
npm ci
```

Create the environment configuration:

```bash
cp .env.example .env
```

Make sure the .env file contains:

```env
VITE_API_URL=http://localhost:5080
```

Start the frontend development server:

```bash
npm run dev
```

Open the application in your browser:

http://localhost:5173

Both the backend and frontend must be running
to use the complete application.

## Local URLs

| Resource    | URL                                   |
| ----------- | ------------------------------------- |
| Frontend    | http://localhost:5173                 |
| Backend API | http://localhost:5080                 |
| Scalar      | http://localhost:5080/scalar          |
| OpenAPI     | http://localhost:5080/openapi/v1.json |

## Testing and Quality Assurance

### Backend Testing

The API was manually tested using Bruno and Scalar.

Tested functionality includes:

- User and post CRUD operations
- Database persistence
- Cascade deletion
- Search and filtering
- Combined query parameters
- Daily and date range reports
- Invalid request handling
- Duplicate email handling
- PostAdded event logging
- CORS configuration

### Frontend Testing

The frontend was manually tested in the browser.

Tested functionality includes:

- Navigation between pages
- User profile management
- Post management
- Form validation
- Search and category filters
- Date range filters
- Statistics and charts
- Daily reports
- API integration
- Error handling
- Custom 404 page

### Build and Code Quality

The frontend successfully passed the production build
and ESLint checks.

Run the production build:

```bash
cd BlogClient
npm run build
```

Run ESLint:

```bash
npm run lint
```

## Project Status

- [x] Project planning
- [x] Backend development
- [x] Database integration
- [x] REST API implementation
- [x] Validation and error handling
- [x] Event-driven logging
- [x] Search and filtering
- [x] Reports and statistics
- [x] UI/UX design
- [x] Frontend development
- [x] Full-stack integration
- [x] Manual functional testing
- [x] Frontend production build
- [x] ESLint verification
- [x] GitHub repository

## Current Limitations

This application was developed as an educational project.

It does not currently implement authentication
or authorization. User profiles are not authenticated accounts.

The application is intended for local demonstration
and learning purposes.

Automated tests and production deployment
are not included in the current version.

## Future Improvements

- Authentication and authorization
- User roles and permissions
- User avatars
- Post images
- Comments and reactions
- Automated unit and integration tests
- Docker configuration
- CI/CD pipeline
- Production deployment

## Author

**Olena Donchenko**

UI/UX Designer & Software Engineering and AI Student

WBS Coding School

- UI/UX Design
- Backend Development
- Frontend Development
- Full-Stack Integration

GitHub: https://github.com/OlenaDonchenko

---

© 2026 DevNotes — Designed and developed by Olena Donchenko.
