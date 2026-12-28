package com.DsaInTelugu.controllers;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.DsaInTelugu.services.TopicCatalogService;
import com.DsaInTelugu.services.TopicCatalogService.TopicGroup;

@RestController
public class TopicController {

    private final TopicCatalogService topicCatalog;

    public TopicController(TopicCatalogService topicCatalog) {
        this.topicCatalog = topicCatalog;
    }

    @GetMapping("/api/topics")
    public List<TopicGroup> getTopics() {
        return topicCatalog.getTopicGroups();
    }
}
