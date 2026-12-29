# Database Schema

## Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ USER_SKILLS : has
    SKILLS ||--o{ USER_SKILLS : "belongs to"
    COMPANIES ||--o{ JOBS : posts
    JOBS ||--o{ JOB_SKILLS : requires
    SKILLS ||--o{ JOB_SKILLS : "belongs to"
    USERS ||--o{ MATCHES : has
    JOBS ||--o{ MATCHES : has

    USERS {
        int id PK
        string email UK
        string password_hash
        string full_name
    }
    COMPANIES {
        int id PK
        string name
        string location
    }
    JOBS {
        int id PK
        int company_id FK
        string title
        text description
        string location
    }
    SKILLS {
        int id PK
        string name UK
    }
    USER_SKILLS {
        int user_id FK
        int skill_id FK
    }
    JOB_SKILLS {
        int job_id FK
        int skill_id FK
    }
    MATCHES {
        int id PK
        int user_id FK
        int job_id FK
        int score
    }
```


## Tables
| Table | Purpose |
|---|---|
| users | Registered users of the platform |
| companies | Employers who post jobs |
| jobs | Job listings, each belonging to one company |
| skills | List of skills |
| user_skills | Links users to their skills |
| job_skills | Links jobs to their required skills |
| matches | Stores a score for each user and job pair |


## Relationships
- One company has many jobs.
- Users and skills are many-to-many, through `user_skills`.
- Jobs and skills are many-to-many, through `job_skills`.
- A match links one user to one job.