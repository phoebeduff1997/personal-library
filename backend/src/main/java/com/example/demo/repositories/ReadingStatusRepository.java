package com.example.demo.repositories;

import com.example.demo.entities.ReadingStatus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReadingStatusRepository extends JpaRepository<ReadingStatus, Long>
{
}
