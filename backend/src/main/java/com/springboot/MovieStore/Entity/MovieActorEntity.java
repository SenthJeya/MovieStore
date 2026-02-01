package com.springboot.MovieStore.Entity;

import jakarta.persistence.*;


@Entity
@Table(name = "movie_actors")
public class MovieActorEntity {
    
    @EmbeddedId
    private MovieActorId id;

    @ManyToOne
    @MapsId("movieId")
    @JoinColumn(name = "movie_id")
    private MovieEntity movie;

    @ManyToOne
    @MapsId("actorId")
    @JoinColumn(name = "actor_id")
    private ActorEntity actor;
    
    private String role;

    public MovieActorEntity() {
    }

    public MovieActorEntity(MovieActorId id, MovieEntity movie, ActorEntity actor, String role) {
        this.id = id;
        this.movie = movie;
        this.actor = actor;
        this.role = role;
    }

    public MovieActorId getId() {
        return id;
    }

    public void setId(MovieActorId id) {
        this.id = id;
    }

    public MovieEntity getMovie() {
        return movie;
    }

    public void setMovie(MovieEntity movie) {
        this.movie = movie;
    }

    public ActorEntity getActor() {
        return actor;
    }

    public void setActor(ActorEntity actor) {
        this.actor = actor;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
