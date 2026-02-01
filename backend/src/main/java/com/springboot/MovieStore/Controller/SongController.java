package com.springboot.MovieStore.Controller;

import com.springboot.MovieStore.Entity.SongEntity;
import com.springboot.MovieStore.Service.SongService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class SongController {
    @Autowired
    private SongService songService;

    @GetMapping("/songs")
    public List<SongEntity> getAllSongs() {
        return songService.getAllSongs();
    }
    
    @GetMapping("/movies/{movieId}/songs")
    public List<SongEntity> getSongsByMovie(@PathVariable Long movieId) {
        return songService.getSongsByMovieId(movieId);
    }

    @PostMapping("/movies/{movieId}/songs")
    public SongEntity createSong(@PathVariable Long movieId, @RequestBody SongEntity song) {
        return songService.saveSong(song, movieId);
    }

    @GetMapping("/songs/{id}")
    public SongEntity getSongById(@PathVariable Long id) {
        return songService.getSongById(id);
    }

    @DeleteMapping("/songs/{id}")
    public void deleteSong(@PathVariable Long id) {
        songService.deleteSong(id);
    }

    @PutMapping("/songs/{id}")
    public SongEntity updateSong(@PathVariable Long id, @RequestBody SongEntity song) {
        return songService.updateSong(id, song);
    }
}
