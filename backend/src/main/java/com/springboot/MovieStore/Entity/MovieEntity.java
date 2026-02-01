package com.springboot.MovieStore.Entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;


@Entity
@Table(name = "movies")
public class MovieEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long movie_id;
    
    private String title;
    private String duration;
    private String language;
    private String director;
    
    @Column(name = "poster_url", columnDefinition = "LONGTEXT")
    private String poster_url;
    
    @JsonProperty("release_year")
    private int releaseYear;
    
    @Column(name = "trailer_url", columnDefinition = "LONGTEXT")
    private String trailer_url;

    @Column(length = 2000)
    private String description;

    private double rating;

    public MovieEntity() {
    }

    public MovieEntity(Long movie_id, String title, String duration, String language, String director, String poster_url, String trailer_url, int releaseYear, String description, double rating) {
        this.movie_id = movie_id;
        this.title = title;
        this.duration = duration;
        this.language = language;
        this.director = director;
        this.poster_url = poster_url;
        this.trailer_url = trailer_url;
        this.releaseYear = releaseYear;
        this.description = description;
        this.rating = rating;
    }

    public Long getMovie_id() {
        return movie_id;
    }

    public void setMovie_id(Long movie_id) {
        this.movie_id = movie_id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDuration() {
        return duration;
    }

    public void setDuration(String duration) {
        this.duration = duration;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getDirector() {
        return director;
    }

    public void setDirector(String director) {
        this.director = director;
    }

    public String getPoster_url() {
        return poster_url;
    }

    public void setPoster_url(String poster_url) {
        this.poster_url = poster_url;
    }

    public String getTrailer_url() {
        return trailer_url;
    }

    public void setTrailer_url(String trailer_url) {
        this.trailer_url = trailer_url;
    }

    public int getReleaseYear() {
        return releaseYear;
    }

    public void setReleaseYear(int releaseYear) {
        this.releaseYear = releaseYear;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public double getRating() {
        return rating;
    }

    public void setRating(double rating) {
        this.rating = rating;
    }

    @Override
    public String toString() {
        return "MovieEntity{" +
                "movie_id=" + movie_id +
                ", title='" + title + '\'' +
                ", duration='" + duration + '\'' +
                ", language='" + language + '\'' +
                ", director='" + director + '\'' +
                ", poster_url='" + poster_url + '\'' +
                ", trailer_url='" + trailer_url + '\'' +
                ", releaseYear=" + releaseYear +
                ", description='" + description + '\'' +
                ", rating=" + rating +
                '}';
    }
}
