package com.DsaInTelugu.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.DsaInTelugu.models.Video;
import com.DsaInTelugu.repository.VideoRepository;

@Service
public class VideoService {
	private final VideoRepository videoRepo;
	@Autowired
	public VideoService(VideoRepository videoRepo) {
		this.videoRepo = videoRepo;
	}
	public ResponseEntity<Video> getVideoService(long id){
		Optional<Video> vid = videoRepo.findById(id);
		if(vid.isPresent()) {
			return ResponseEntity.ok(vid.get());
		}
		return ResponseEntity.notFound().build();
	}
	public ResponseEntity<List<Video>> getVideoListService(String category){
		List<Video> list = videoRepo.getByCategory(category);
		if(list.isEmpty()) return ResponseEntity.notFound().build();
		return ResponseEntity.ok(list);
	}
}
