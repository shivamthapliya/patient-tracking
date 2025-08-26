# MediMigrator
MediMigrator is a Node.js/Express application for managing hospital patient records, visits, and visit images, with AWS S3 integration for image storage and Redis caching for fast retrieval.

## Features

- Add, search, and list patients
- Record patient visits with details
- Upload and associate images with visits (stored on AWS S3)
- View visit history with images
- Redis caching for visit history queries
- MySQL (AWS RDS) as the database
- Input validation using Joi
- Modern, responsive frontend (HTML/CSS/JS)

## Project Structure

```
.
├── app.js
├── config/
│   ├── config.json
│   └── multerConfig.js
├── controller/
│   └── upload.js
├── middleware/
│   └── joiValidator.js
├── migrations/
├── models/
├── public/
│   ├── add.html
│   ├── history.html
│   ├── index.html
│   ├── search.html
│   ├── style.css
│   └── visit.html
├── routes/
│   ├── patient.routes.js
│   ├── validation.js
│   └── visit.routes.js
├── redis.js
├── package.json
└── .env
```

## Setup

1. **Clone the repository**

2. **Install dependencies**
   ```sh
   npm install
   ```

3. **Configure environment variables**

   Create a `.env` file with your AWS and database credentials:
   ```
   AWS_ACCESS_KEY_ID=your_aws_access_key
   AWS_SECRET_ACCESS_KEY=your_aws_secret_key
   ```

   Edit `config/config.json` for your MySQL/AWS RDS settings.

4. **Run database migrations**

   Use Sequelize CLI or your preferred tool to run migrations in the `migrations/` folder.

5. **Start Redis**

   Make sure Redis is running locally or update the connection in [`redis.js`](redis.js).

6. **Start the server**
   ```sh
   npm run dev
   ```

7. **Access the app**

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

- `POST /patients` — Add a new patient
- `GET /patients` — List all patients
- `GET /patients/search?id=...` — Search patient by ID
- `POST /visits` — Record a new visit
- `GET /patients/:id/visits` — Get visit history (with images)
- `POST /upload` — Upload image for a visit

## Technologies Used

- Node.js, Express
- Sequelize ORM (MySQL/AWS RDS)
- Redis
- AWS S3 (via `@aws-sdk/client-s3` and `multer-s3`)
- Joi (validation)
- HTML/CSS/JS frontend

##