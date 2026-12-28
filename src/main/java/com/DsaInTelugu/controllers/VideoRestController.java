package com.DsaInTelugu.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.DsaInTelugu.services.VideoService;

@RestController
public class VideoRestController {
	private final VideoService videoService;
	@Autowired
	public VideoRestController(VideoService videoService){
		this.videoService = videoService;
	}
	
	@GetMapping("/index/{category}")
	public ResponseEntity getVideoListRequest(@PathVariable("category") String category) {
		return videoService.getVideoListService(category);
	}
	
}
