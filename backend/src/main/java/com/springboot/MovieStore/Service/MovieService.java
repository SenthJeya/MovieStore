package com.springboot.MovieStore.Service;

import com.springboot.MovieStore.Entity.MovieEntity;
import com.springboot.MovieStore.Repository.MovieRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MovieService {
    @Autowired
    private MovieRepository movieRepository;

    public List<MovieEntity> getAllMovies() {
        return movieRepository.findAll().stream()
                .sorted((a, b) -> b.getMovie_id().compareTo(a.getMovie_id()))
                .collect(Collectors.toList());
    }

    public MovieEntity getMovieById(Long id) {
        return movieRepository.findById(id).orElse(null);
    }

    public MovieEntity saveMovie(MovieEntity movie) {
        return movieRepository.save(movie);
    }

    public void deleteMovie(Long id) {
        movieRepository.deleteById(id);
    }

    public MovieEntity updateMovie(Long id, MovieEntity movieDetails) {
        MovieEntity movie = movieRepository.findById(id).orElse(null);
        if (movie != null) {
            movie.setTitle(movieDetails.getTitle());
            movie.setDirector(movieDetails.getDirector());
            movie.setDuration(movieDetails.getDuration());
            movie.setLanguage(movieDetails.getLanguage());
            movie.setReleaseYear(movieDetails.getReleaseYear());
            movie.setRating(movieDetails.getRating());
            movie.setPoster_url(movieDetails.getPoster_url());
            movie.setTrailer_url(movieDetails.getTrailer_url());
            movie.setDescription(movieDetails.getDescription());
            return movieRepository.save(movie);
        }
        return null;
    }
}
