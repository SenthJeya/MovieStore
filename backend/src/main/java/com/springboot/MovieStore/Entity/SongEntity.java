package com.springboot.MovieStore.Entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "songs")
public class SongEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "song_id")
    private Long id; // Consistent ID naming usually preferred, but keeping song_id logic if needed

    @ManyToOne
    @JoinColumn(name = "movie_id", nullable = false)
    private MovieEntity movie;

    private String title;
    private String duration;
    
    @Column(name = "track_number")
    @JsonProperty("track_number")
    private int trackNumber;
    
    @Column(name = "music_director")
    @JsonProperty("music_director")
    private String musicDirector;
    
    private String lyricist;
    
    @Column(name = "audio_url", columnDefinition = "LONGTEXT")
    @JsonProperty("audio_url")
    private String audioUrl;

    public SongEntity() {
    }

    public SongEntity(Long id, MovieEntity movie, String title, String duration, int trackNumber, String musicDirector, String lyricist, String audioUrl) {
        this.id = id;
        this.movie = movie;
        this.title = title;
        this.duration = duration;
        this.trackNumber = trackNumber;
        this.musicDirector = musicDirector;
        this.lyricist = lyricist;
        this.audioUrl = audioUrl;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public MovieEntity getMovie() {
        return movie;
    }

    public void setMovie(MovieEntity movie) {
        this.movie = movie;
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

    public int getTrackNumber() {
        return trackNumber;
    }

    public void setTrackNumber(int trackNumber) {
        this.trackNumber = trackNumber;
    }

    public String getMusicDirector() {
        return musicDirector;
    }

    public void setMusicDirector(String musicDirector) {
        this.musicDirector = musicDirector;
    }

    public String getLyricist() {
        return lyricist;
    }

    public void setLyricist(String lyricist) {
        this.lyricist = lyricist;
    }

    public String getAudioUrl() {
        return audioUrl;
    }

    public void setAudioUrl(String audioUrl) {
        this.audioUrl = audioUrl;
    }
}
