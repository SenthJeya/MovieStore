package com.springboot.MovieStore.Controller;

import com.springboot.MovieStore.Entity.MovieEntity;
import com.springboot.MovieStore.Service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class MovieController {
    @Autowired
    private MovieService movieService;

    @GetMapping("/movies")
    public List<MovieEntity> getAllMovies() {
        return movieService.getAllMovies();
    }

    @PostMapping("/movies")
    public MovieEntity createMovie(@RequestBody MovieEntity movie) {
        return movieService.saveMovie(movie);
    }
    
    @GetMapping("/movies/{id}")
    public MovieEntity getMovieById(@PathVariable Long id) {
        return movieService.getMovieById(id);
    }

    @DeleteMapping("/movies/{id}")
    public void deleteMovie(@PathVariable Long id) {
        movieService.deleteMovie(id);
    }

    @PutMapping("/movies/{id}")
    public MovieEntity updateMovie(@PathVariable Long id, @RequestBody MovieEntity movie) {
        return movieService.updateMovie(id, movie);
    }
}
