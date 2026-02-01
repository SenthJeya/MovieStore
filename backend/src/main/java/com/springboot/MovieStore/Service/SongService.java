package com.springboot.MovieStore.Service;

import com.springboot.MovieStore.Entity.MovieEntity;
import com.springboot.MovieStore.Entity.SongEntity;
import com.springboot.MovieStore.Repository.MovieRepository;
import com.springboot.MovieStore.Repository.SongRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class SongService {
    @Autowired
    private SongRepository songRepository;
    
    @Autowired
    private MovieRepository movieRepository;

    public List<SongEntity> getAllSongs() {
        return songRepository.findAll();
    }
    
    public List<SongEntity> getSongsByMovieId(Long movieId) {
        return songRepository.findByMovieId(movieId);
    }

    public SongEntity getSongById(Long id) {
        return songRepository.findById(id).orElse(null);
    }

    // Save song with movie association
    public SongEntity saveSong(SongEntity song, Long movieId) {
        MovieEntity movie = movieRepository.findById(movieId)
            .orElseThrow(() -> new RuntimeException("Movie not found"));
        song.setMovie(movie);
        return songRepository.save(song);
    }

    public void deleteSong(Long id) {
        songRepository.deleteById(id);
    }

    public SongEntity updateSong(Long id, SongEntity songDetails) {
        SongEntity song = songRepository.findById(id).orElse(null);
        if (song != null) {
            song.setTitle(songDetails.getTitle());
            song.setDuration(songDetails.getDuration());
            song.setTrackNumber(songDetails.getTrackNumber());
            song.setMusicDirector(songDetails.getMusicDirector());
            song.setLyricist(songDetails.getLyricist());
            song.setAudioUrl(songDetails.getAudioUrl());
            // Note: movie association should remain the same
            return songRepository.save(song);
        }
        return null;
    }
}
