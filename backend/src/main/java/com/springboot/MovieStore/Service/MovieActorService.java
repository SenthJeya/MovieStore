package com.springboot.MovieStore.Service;

import com.springboot.MovieStore.Entity.*;
import com.springboot.MovieStore.Repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class MovieActorService {
    @Autowired
    private MovieActorRepository movieActorRepository;
    @Autowired
    private MovieRepository movieRepository;
    @Autowired
    private ActorRepository actorRepository;

    public MovieActorEntity addActorToMovie(Long movie_id, Long actor_Id, String role) {
        MovieEntity movie = movieRepository.findById(movie_id)
            .orElseThrow(() -> new RuntimeException("Movie not found"));
        ActorEntity actor = actorRepository.findById(actor_Id)
            .orElseThrow(() -> new RuntimeException("Actor not found"));

        MovieActorId id = new MovieActorId(movie_id, actor_Id);

        MovieActorEntity movieActor = new MovieActorEntity();
        movieActor.setId(id);
        movieActor.setMovie(movie);
        movieActor.setActor(actor);
        movieActor.setRole(role);

        return movieActorRepository.save(movieActor);
    }

    public java.util.List<MovieActorEntity> getActorsByMovie(Long movie_id) {
        return movieActorRepository.findByMovie_Movie_id(movie_id);
    }

    public void removeActorFromMovie(Long movie_id, Long actor_Id) {
        movieActorRepository.deleteById(new MovieActorId(movie_id, actor_Id));
    }
}
