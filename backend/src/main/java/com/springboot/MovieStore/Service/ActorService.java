package com.springboot.MovieStore.Service;

import com.springboot.MovieStore.Entity.ActorEntity;
import com.springboot.MovieStore.Repository.ActorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ActorService {
    @Autowired
    private ActorRepository actorRepository;

    public List<ActorEntity> getAllActors() {
        return actorRepository.findAll();
    }

    public ActorEntity getActorById(Long id) {
        return actorRepository.findById(id).orElse(null);
    }

    public ActorEntity saveActor(ActorEntity actor) {
        return actorRepository.save(actor);
    }

    public void deleteActor(Long id) {
        actorRepository.deleteById(id);
    }

    public ActorEntity updateActor(Long id, ActorEntity actorDetails) {
        ActorEntity actor = actorRepository.findById(id).orElse(null);
        if (actor != null) {
            actor.setFirstName(actorDetails.getFirstName());
            actor.setLastName(actorDetails.getLastName());
            actor.setDob(actorDetails.getDob());
            actor.setNationality(actorDetails.getNationality());
            actor.setProfilePhotoUrl(actorDetails.getProfilePhotoUrl());
            return actorRepository.save(actor);
        }
        return null;
    }
}
