package com.springboot.MovieStore.Entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.LocalDate;
import jakarta.persistence.*;

@Entity
@Table(name = "actors")
public class ActorEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long actor_id;
    
    @Column(name = "first_name")
    @JsonProperty("first_name")
    private String firstName;
    
    @Column(name = "last_name")
    @JsonProperty("last_name")
    private String lastName;
    
    private LocalDate dob;
    
    private String nationality;
    
    @Column(name = "profile_photo_url", columnDefinition = "LONGTEXT")
    @JsonProperty("profile_photo_url")
    private String profilePhotoUrl;

    public ActorEntity() {
    }

    public ActorEntity(Long actor_id, String firstName, String lastName, LocalDate dob, String nationality, String profilePhotoUrl) {
        this.actor_id = actor_id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.dob = dob;
        this.nationality = nationality;
        this.profilePhotoUrl = profilePhotoUrl;
    }

    public Long getActor_id() {
        return actor_id;
    }

    public void setActor_id(Long actor_id) {
        this.actor_id = actor_id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public LocalDate getDob() {
        return dob;
    }

    public void setDob(LocalDate dob) {
        this.dob = dob;
    }

    public String getNationality() {
        return nationality;
    }

    public void setNationality(String nationality) {
        this.nationality = nationality;
    }

    public String getProfilePhotoUrl() {
        return profilePhotoUrl;
    }

    public void setProfilePhotoUrl(String profilePhotoUrl) {
        this.profilePhotoUrl = profilePhotoUrl;
    }

    @Override
    public String toString() {
        return "ActorEntity{" +
                "actor_id=" + actor_id +
                ", firstName='" + firstName + '\'' +
                ", lastName='" + lastName + '\'' +
                ", dob=" + dob +
                ", nationality='" + nationality + '\'' +
                ", profilePhotoUrl='" + profilePhotoUrl + '\'' +
                '}';
    }
}
