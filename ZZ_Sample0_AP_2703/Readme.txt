Node.js Express REST API
========================

A backend REST API built with Node.js and Express.
Created to validate if Node.js can replicate Java Spring Boot's layered architecture.

Tech Stack
----------
- Node.js v22.13.1 (LTS)
- Express v4.x
- npm 10.9.2
- IDE: SAP Business Application Studio (Basic Dev Space)

Project Structure
-----------------
NodeJsProject/
├── src/
│   ├── models/          → Entity classes equivalent
│   ├── routes/          → @RestController equivalent
│   ├── services/        → @Service equivalent
│   └── repositories/    → @Repository equivalent
├── package.json         → pom.xml equivalent
└── server.js            → Application.java equivalent

API Endpoints
-------------
GET /vendors → Returns list of all vendors



Author: Aayush Porwal
License: UNLICENSED