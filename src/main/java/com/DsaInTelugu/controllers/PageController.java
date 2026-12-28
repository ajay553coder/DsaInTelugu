package com.DsaInTelugu.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

import com.DsaInTelugu.services.VideoService;

@Controller
public class PageController {
	
	@GetMapping("/index")
	public String indexPageRequest() {
		return "index.jsp";
	}
	@GetMapping("/watch")
	public String watchPageRequest() {
		return "watch.jsp";
	}
	@GetMapping("/contact")
	public String contactPageRequest() {
		return "contact.jsp";
	}
	@GetMapping("/about")
	public String aboutPageRequest() {
		return "about.jsp";
	}
}
