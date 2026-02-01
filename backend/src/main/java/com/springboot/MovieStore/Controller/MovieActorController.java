package com.springboot.MovieStore.Controller;

import com.springboot.MovieStore.Entity.MovieActorEntity;
import com.springboot.MovieStore.Service.MovieActorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class MovieActorController {
    @Autowired
    private MovieActorService movieActorService;

    @GetMapping("/movies/{movie_id}/actors")
    public List<MovieActorEntity> getActorsByMovie(@PathVariable Long movie_id) {
        return movieActorService.getActorsByMovie(movie_id);
    }

    @PostMapping("/movies/{movie_id}/actors/{actor_id}")
    public MovieActorEntity addActorToMovie(@PathVariable Long movie_id, @PathVariable Long actor_id, @RequestParam String role) {
        return movieActorService.addActorToMovie(movie_id, actor_id, role);
    }

    @DeleteMapping("/movies/{movie_id}/actors/{actor_id}")
    public void removeActorFromMovie(@PathVariable Long movie_id, @PathVariable Long actor_id) {
        movieActorService.removeActorFromMovie(movie_id, actor_id);
    }
}
