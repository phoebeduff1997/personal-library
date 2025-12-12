package com.example.demo.entities;

import com.example.demo.entities.enums.Status;
import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.*;
import lombok.*;

import java.time.ZonedDateTime;

@Getter
@Setter
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "reading_status")
public class ReadingStatus
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private Status status;

    @Column(name = "updated_at")
    private ZonedDateTime updatedAt;

	public static ReadingStatus createDefaultReadingStatus()
	{
		return ReadingStatus.builder()
				.status(Status.WISHLIST)
				.updatedAt(ZonedDateTime.now())
				.build();
	}
}
