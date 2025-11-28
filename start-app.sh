#!/bin/bash

# Unset empty database environment variables that shadow secrets
unset DATABASE_URL
unset PGHOST
unset PGUSER
unset PGPASSWORD
unset PGDATABASE
unset PGPORT

# Start the application
npm run dev
