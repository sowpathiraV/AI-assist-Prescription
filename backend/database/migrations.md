Initialize migrations after installing dependencies:

1. `cd backend`
2. `flask --app app db init`
3. `flask --app app db migrate -m "Initial schema"`
4. `flask --app app db upgrade`

The application also creates tables automatically during development to keep first run simple.
