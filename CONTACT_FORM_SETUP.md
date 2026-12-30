# Contact form setup

The contact form writes each valid enquiry to MySQL and sends the enquiry to
`Info@advancedhospital.co.in` and `Nikhilexam@yahoo.in`. It also sends a receipt
to the email address entered by the visitor. All messages are sent from
`info@advancedhospital.co.in`.

1. Create a MySQL database and table by running `database/schema.sql` with a
   MySQL account that can create databases and tables.
2. Copy `.env.example` to `.env.local` in the project root and fill in the
   database and SMTP settings. Keep `.env.local` private; it is ignored by Git.
3. Configure the SMTP provider to allow sending as
   `info@advancedhospital.co.in`. Set `SMTP_SECURE=true` when using implicit TLS
   (commonly port 465); leave it `false` for STARTTLS (commonly port 587).
4. Restart the Next.js server after changing environment variables.

The API validates all submitted fields on the server and requires the database
and SMTP settings to be configured before submissions can be completed.
