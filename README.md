# Blog API

## Project Overview

Blog API is a RESTful Web API developed with C#, ASP.NET Core
and Entity Framework Core.

The application allows users to create profiles, publish posts,
organize content by categories, search and filter posts,
and generate blog statistics.

This project was developed as part of the Software Engineering
& AI program at WBS Coding School.

## Features

- User profile management
- Post management
- Post categories
- Full-text search by title and content
- Case-insensitive search
- Filtering by category and date range
- Combined search and filtering
- Daily blog statistics
- Date range reports
- Top categories
- Persistent data storage
- Automatic database migrations
- Initial seed data
- DTO validation
- Global exception handling
- Event-driven logging
- OpenAPI documentation
- Interactive Scalar API reference
- CORS configuration for frontend integration

## Technologies

| Technology            | Purpose                     |
| --------------------- | --------------------------- |
| C#                    | Programming language        |
| .NET 10               | Application platform        |
| ASP.NET Core          | Web API framework           |
| Minimal APIs          | API endpoints               |
| Entity Framework Core | Object-relational mapping   |
| SQLite                | Database                    |
| LINQ                  | Data querying and filtering |
| OpenAPI               | API documentation           |
| Scalar                | Interactive API reference   |
| Bruno                 | Manual API testing          |
| Git & GitHub          | Version control             |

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
├── .gitignore
├── BlogApi.slnx
├── dotnet-tools.json
├── global.json
└── README.md
```

## Application Architecture

The application uses a layered architecture with
separation of responsibilities.

```text
HTTP Request
     |
     v
Endpoints
     |
     v
Services
     |
     v
Entity Framework Core
     |
     v
SQLite Database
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

## Database

The application uses SQLite with Entity Framework Core.

### Entities

- User
- Post
- Category

### Relationships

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

## Validation and Error Handling

The application uses DTO validation, custom exceptions,
endpoint filters and a global exception handler.

Errors are returned using the ProblemDetails format.

| Status Code               | Description             |
| ------------------------- | ----------------------- |
| 200 OK                    | Successful request      |
| 201 Created               | Resource created        |
| 204 No Content            | Resource deleted        |
| 400 Bad Request           | Invalid request data    |
| 404 Not Found             | Resource not found      |
| 409 Conflict              | Duplicate email address |
| 500 Internal Server Error | Unexpected server error |

## Event-Driven Logging

The application uses the standard .NET event pattern.

When a new post is successfully saved to the database,
the PostAdded event is raised.

```text
PostService
     |
     v
Post saved to database
     |
     v
PostAdded event
     |
     v
PostAddedLogger
     |
     v
Application log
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

## Getting Started

### Prerequisites

- .NET 10 SDK
- Git
- Visual Studio Code or another IDE

### Installation

Clone the repository:

```bash
git clone https://github.com/OlenaDonchenko/dotnet-blog-api.git
```

Navigate to the repository:

```bash
cd dotnet-blog-api
```

Restore dependencies:

```bash
dotnet restore
```

Restore local .NET tools:

```bash
dotnet tool restore
```

Navigate to the API project:

```bash
cd BlogApi
```

Build the application:

```bash
dotnet build
```

Run the application:

```bash
dotnet run
```

### Local URLs

| Resource | URL                                   |
| -------- | ------------------------------------- |
| API      | http://localhost:5080                 |
| Scalar   | http://localhost:5080/scalar          |
| OpenAPI  | http://localhost:5080/openapi/v1.json |

The application creates and updates the database
during startup in the development environment.

## API Testing

The API was manually tested using Bruno and Scalar.

Tested functionality includes:

- User and post management
- Database persistence
- Search and filtering
- Combined query parameters
- Daily and date range reports
- Invalid request handling
- Duplicate email handling
- PostAdded event logging
- CORS response headers

## Project Status

Backend implementation completed.

Frontend integration is planned as the next development stage.

This educational API does not currently implement
authentication or authorization.

## Author

Olena Donchenko

Software Engineering & AI Student
WBS Coding School

GitHub: https://github.com/OlenaDonchenko
