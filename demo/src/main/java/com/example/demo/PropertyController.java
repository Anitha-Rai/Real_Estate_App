package com.example.demo;

import com.cloudinary.Cloudinary;
import com.example.demo.entity.Property;
import com.example.demo.repository.PropertyRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/properties")
@CrossOrigin("*")
public class PropertyController {

    @Autowired
    private PropertyRepository repo;

    @Autowired
    private Cloudinary cloudinary;   

    @GetMapping
    public List<Property> getAll() {
        return repo.findAll();
    }

    @PostMapping
    public Property add(@RequestBody Property p) {
        return repo.save(p);
    }

   @GetMapping("/{id}")
public Property getOne(@PathVariable Long id) {
    return repo.findById(id)
        .orElseThrow(() -> new RuntimeException("Property not found"));
}
    // IMAGE UPLOAD
   @PostMapping("/upload")
public Property upload(
        @RequestParam("title") String title,
        @RequestParam("location") String location,
        @RequestParam("price") String price,
        @RequestParam("description") String description,
        @RequestParam("type") String type,
        @RequestParam("image") MultipartFile file
) {
    try {
        if (file.isEmpty()) {
            throw new RuntimeException("Image not received");
        }

        Map<?, ?> uploadResult =
                cloudinary.uploader().upload(file.getBytes(), new HashMap<>(Map.of("resource_type", "auto")));

        String imageUrl = uploadResult.get("secure_url").toString();

        Property p = new Property();
        p.setTitle(title);
        p.setLocation(location);
        p.setPrice(Double.parseDouble(price));
        p.setDescription(description);
        p.setType(type);
        p.setImageUrl(imageUrl);

        return repo.save(p);

    } catch (Exception e) {
        e.printStackTrace();
        throw new RuntimeException("Upload failed: " + e.getMessage());
    }

    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
    throw new RuntimeException("Property not found");
}
repo.deleteById(id);
return "Deleted";
    }

    @PutMapping("/{id}")
    public Property update(@PathVariable Long id, @RequestBody Property p) {
        Property existing = repo.findById(id)
    .orElseThrow(() -> new RuntimeException("Property not found"));

        if (existing != null) {
            existing.setTitle(p.getTitle());
            existing.setLocation(p.getLocation());
            existing.setPrice(p.getPrice());
            existing.setDescription(p.getDescription());
            existing.setType(p.getType());
            return repo.save(existing);
        }

        return null;
    }
}
