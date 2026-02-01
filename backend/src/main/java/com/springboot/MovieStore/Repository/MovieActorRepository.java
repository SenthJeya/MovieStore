package com.springboot.MovieStore.Repository;

import com.springboot.MovieStore.Entity.MovieActorEntity;
import com.springboot.MovieStore.Entity.MovieActorId;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface MovieActorRepository extends JpaRepository<MovieActorEntity, MovieActorId> {
    @Query("SELECT ma FROM MovieActorEntity ma WHERE ma.movie.movie_id = :movieId")
    java.util.List<MovieActorEntity> findByMovie_Movie_id(Long movieId);
}
