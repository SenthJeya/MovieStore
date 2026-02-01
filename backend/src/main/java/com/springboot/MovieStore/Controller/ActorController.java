package com.springboot.MovieStore.Controller;

import com.springboot.MovieStore.Entity.ActorEntity;
import com.springboot.MovieStore.Service.ActorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/actors")
public class ActorController {
    @Autowired
    private ActorService actorService;

    @GetMapping
    public List<ActorEntity> getAllActors() {
        return actorService.getAllActors();
    }

    @PostMapping
    public ActorEntity createActor(@RequestBody ActorEntity actor) {
        return actorService.saveActor(actor);
    }

    @GetMapping("/{id}")
    public ActorEntity getActorById(@PathVariable Long id) {
        return actorService.getActorById(id);
    }

    @PutMapping("/{id}")
    public ActorEntity updateActor(@PathVariable Long id, @RequestBody ActorEntity actor) {
        return actorService.updateActor(id, actor);
    }

    @DeleteMapping("/{id}")
    public void deleteActor(@PathVariable Long id) {
        actorService.deleteActor(id);
    }
}
