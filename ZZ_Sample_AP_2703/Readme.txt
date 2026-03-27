ROJECT: Purchase Order CAP Application
========================================
 
OVERVIEW
--------
This is a simple SAP Cloud Application Programming (CAP) project built with Node.js. 
It exposes Purchase Order data through an OData v4 service backed by a SQLite database.
 
 
PROJECT STRUCTURE
-----------------
The project contains a database schema defining the PurchaseOrders entity with fields 
like PO number, vendor name, amount, and status. The service layer exposes this entity 
via an OData endpoint. Sample data is loaded from a CSV file during deployment.
 
 
TECH STACK
----------
- SAP CAP (CDS) version 9
- Node.js with Express
- SQLite (local database)
- OData v4
 
 
ENTITY
------
PurchaseOrders contains the following fields:
- ID: Unique identifier (UUID)
- PO Number: Purchase order reference number
- Vendor: Supplier or vendor name
- Amount: Order value in decimal format
- Status: Current state of the order (e.g. CREATED, APPROVED, REJECTED)
 
 
 
 
SAMPLE DATA
-----------
The project includes 10 sample purchase orders from Indian companies such as 
Tata Steel, Reliance Industries, Infosys, Wipro, and others with various statuses.
 
 
SETUP STEPS
-----------
1. Install dependencies using npm install
2. Deploy the database schema and load sample data using cds deploy
3. Start the development server using cds watch
4. Access the service at http://localhost:4004
 
 
NOTES
-----
- The SQLite database file is generated locally and is not meant for production use.
- For production, the database can be switched to SAP HANA by changing the configuration.
- Always stop the server with Ctrl+C before restarting to avoid port conflicts.
 