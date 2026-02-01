package com.springboot.MovieStore.Repository;

import com.springboot.MovieStore.Entity.SongEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SongRepository extends JpaRepository<SongEntity, Long> {
    @Query("SELECT s FROM SongEntity s WHERE s.movie.movie_id = :movieId")
    List<SongEntity> findByMovieId(@Param("movieId") Long movieId);
}
