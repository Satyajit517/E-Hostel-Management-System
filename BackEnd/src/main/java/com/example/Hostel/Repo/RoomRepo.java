package com.example.Hostel.Repo;

import com.example.Hostel.Entities.Room;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoomRepo extends JpaRepository<Room, Long> {
}
