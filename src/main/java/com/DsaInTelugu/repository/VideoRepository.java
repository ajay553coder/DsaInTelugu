package com.DsaInTelugu.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.DsaInTelugu.models.Video;
import java.util.List;


@Repository
public interface VideoRepository extends JpaRepository<Video , Long>{
	List<Video> getByCategory(String category);
}
