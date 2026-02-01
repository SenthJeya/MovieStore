# Movie Store API Collection

Base URL: `http://localhost:8080`

## 1. Movies

### Create a Movie
**POST** `/movies`
**Body (JSON)**:
```json
{
  "title": "Inception",
  "director": "Christopher Nolan",
  "duration": "2h 28m",
  "language": "English",
  "description": "A thief who steals corporate secrets through the use of dream-sharing technology...",
  "posterUrl": "https://example.com/inception.jpg",
  "rating": 8.8
}
```

### Get All Movies
**GET** `/movies`

### Get Movie by ID
**GET** `/movies/{id}`

### Delete Movie
**DELETE** `/movies/{id}`

---

## 2. Actors

### Create an Actor
**POST** `/actors`
**Body (JSON)**:
```json
{
  "firstName": "Leonardo",
  "lastName": "DiCaprio",
  "dob": "1974-11-11",
  "nationality": "American",
  "profilePhotoUrl": "https://example.com/leo.jpg"
}
```

### Get All Actors
**GET** `/actors`

### Get Actor by ID
**GET** `/actors/{id}`

### Delete Actor
**DELETE** `/actors/{id}`

---

## 3. Movie-Actor Linking

### Add Actor to Movie (Link)
**POST** `/movies/{movieId}/actors/{actorId}`
**Body (Text - Optional)**:
`"Lead Actor"` (The role of the actor in the movie)

---

## 4. Songs

### Create a Song for a Movie
**POST** `/movies/{movieId}/songs`
**Body (JSON)**:
```json
{
  "title": "Time",
  "duration": "4:35",
  "trackNumber": 1,
  "musicDirector": "Hans Zimmer",
  "lyricist": "N/A",
  "audioUrl": "https://example.com/time.mp3"
}
```

### Get All Songs
**GET** `/songs`

### Get Songs by Movie
**GET** `/movies/{movieId}/songs`

### Get Song by ID
**GET** `/songs/{id}`

### Delete Song
**DELETE** `/songs/{id}`
