import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { RoomSection } from './components/RoomSection';
import { ExperienceSection } from './components/ExperienceSection';
import { DiningSection } from './components/DiningSection';
import { EventsSection } from './components/EventsSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingFormModal } from './components/BookingFormModal';
import { RoomDetailModal } from './components/RoomDetailModal';
import { Room, BookingFormData } from './types';

export function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingInitialData, setBookingInitialData] = useState<Partial<BookingFormData>>({});
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const handleOpenBooking = (data?: Partial<BookingFormData>) => {
    if (data) {
      setBookingInitialData(data);
    } else {
      setBookingInitialData({});
    }
    setBookingModalOpen(true);
  };

  const handleEnquireRoom = (roomName: string) => {
    setBookingInitialData({ roomType: roomName });
    setBookingModalOpen(true);
  };

  const handleEnquireExperience = (expTitle: string) => {
    setBookingInitialData({
      specialRequests: `Interested in arranging excursion: ${expTitle}`,
    });
    setBookingModalOpen(true);
  };

  const handleEnquireDining = (diningTitle?: string) => {
    setBookingInitialData({
      specialRequests: diningTitle
        ? `Dining table / service enquiry: ${diningTitle}`
        : 'Dining enquiry',
    });
    setBookingModalOpen(true);
  };

  const handleEnquireEvent = (eventTitle?: string) => {
    setBookingInitialData({
      specialRequests: eventTitle
        ? `Event enquiry for: ${eventTitle}`
        : 'Event enquiry',
      guestsCount: 'Tour Group',
    });
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EE] text-[#1E232A]">
      {/* Navigation */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero onOpenBooking={handleOpenBooking} />
        <AboutSection onOpenBooking={() => handleOpenBooking()} />
        <RoomSection
          onExploreRoom={(room) => setSelectedRoom(room)}
          onEnquireRoom={handleEnquireRoom}
        />
        <ExperienceSection onEnquireExperience={handleEnquireExperience} />
        <DiningSection onEnquireDining={handleEnquireDining} />
        <EventsSection onEnquireEvent={handleEnquireEvent} />
        <ServicesSection />
        <GallerySection />
        <ReviewsSection />
        <LocationSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <BookingFormModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialData={bookingInitialData}
      />

      <RoomDetailModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onEnquire={handleEnquireRoom}
      />
    </div>
  );
}

export default App;
