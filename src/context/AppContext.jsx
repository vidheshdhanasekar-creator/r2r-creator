import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const DEFAULT_BOOKINGS = [
  {
    id: 'B-101',
    clientName: 'Sarah Jenkins',
    clientAvatar: 'SJ',
    packageType: 'Cinematic Reel',
    date: '2026-06-05',
    time: '10:00 AM - 02:00 PM',
    location: 'Downtown Arts District, Studio A',
    status: 'Confirmed',
    price: 450,
    instructions: 'Urban fashion shoot. Bring high-speed lens for motion capture. Client requests raw files + 3 edited vertical videos.',
    requirements: ['Sony A7SIII', 'Ronin S3 Gimbal', '85mm Prime Lens'],
    deliverables: ['3 Cinematic Reels (9:16)', 'Color-graded Raw Footage', '15 Select High-Res Frames'],
    timeline: [
      { label: 'Concept Call', done: true },
      { label: 'Location Booking', done: true },
      { label: 'Shoot Day', done: false },
      { label: 'Editing Delivery', done: false }
    ]
  },
  {
    id: 'B-102',
    clientName: 'Nova Fitness App',
    clientAvatar: 'NF',
    packageType: 'Gym Promo Video',
    date: '2026-06-08',
    time: '06:00 AM - 10:00 AM',
    location: 'Iron Gym, West End',
    status: 'Pending',
    price: 850,
    instructions: 'High-energy fitness montage. Focus on athlete movement, sweat details, and fast pacing. Music track provided.',
    requirements: ['Sony A7SIII', 'DJI Mavic 3 Pro (for exterior)', 'Led Panels'],
    deliverables: ['1 Main Promo (60s)', '3 Social Teasers (15s)', 'Full RAW Log Clips'],
    timeline: [
      { label: 'Concept Call', done: true },
      { label: 'Shot list alignment', done: false },
      { label: 'Shoot Day', done: false },
      { label: 'Editing Delivery', done: false }
    ]
  },
  {
    id: 'B-103',
    clientName: 'Marcus Chen',
    clientAvatar: 'MC',
    packageType: 'Portrait Session',
    date: '2026-06-03',
    time: '04:00 PM - 07:00 PM',
    location: 'Golden Gate Park, SF',
    status: 'In Progress',
    price: 350,
    instructions: 'Natural light portrait shoot. Golden hour shoot starting at 4:30 PM. Bohemian-style outfits.',
    requirements: ['Sony A7SIII', '85mm Prime Lens', 'Reflector Board'],
    deliverables: ['25 Retouched Photos', 'Lightroom Custom Presets Used'],
    timeline: [
      { label: 'Concept Call', done: true },
      { label: 'Shoot Day', done: true },
      { label: 'First Draft Review', done: true },
      { label: 'Final Delivery', done: false }
    ]
  },
  {
    id: 'B-104',
    clientName: 'Apex Tech Solutions',
    clientAvatar: 'AT',
    packageType: 'Product Showcase',
    date: '2026-05-28',
    time: '09:00 AM - 05:00 PM',
    location: 'Modern Loft Office, SOMA',
    status: 'Completed',
    price: 1200,
    instructions: 'Sleek, minimalist product shots of smart home device. Dark mode background aesthetic.',
    requirements: ['Sony A7SIII', 'Macro Lens', 'Aputure 120D Lights', 'Slider'],
    deliverables: ['1 Product Hero Video (30s)', '10 Close-up Marketing Photos'],
    timeline: [
      { label: 'Concept Call', done: true },
      { label: 'Storyboard Approval', done: true },
      { label: 'Shoot Day', done: true },
      { label: 'Final Delivery', done: true }
    ]
  },
  {
    id: 'B-105',
    clientName: 'Emma Watson LLC',
    clientAvatar: 'EW',
    packageType: 'Fashion Reel Pack',
    date: '2026-05-15',
    time: '11:00 AM - 03:00 PM',
    location: 'Rooftop Lounge, Chelsea',
    status: 'Cancelled',
    price: 600,
    instructions: 'Cancelled by client due to rain forecast. No reschedule date set yet.',
    requirements: [],
    deliverables: [],
    timeline: []
  }
];

const DEFAULT_PORTFOLIO = [
  {
    id: 'P-01',
    type: 'Reels',
    title: 'Cyberpunk Tokyo Nights',
    coverUrl: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80',
    views: '124.5K',
    engagement: '18.4%',
    featured: true,
    date: '2026-05-20'
  },
  {
    id: 'P-02',
    type: 'Reels',
    title: 'Neon Gym Pumping',
    coverUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=600&q=80',
    views: '89.2K',
    engagement: '12.1%',
    featured: true,
    date: '2026-05-18'
  },
  {
    id: 'P-03',
    type: 'Photos',
    title: 'Golden Hour Concrete Jungle',
    coverUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=600&q=80',
    views: '4.2K likes',
    engagement: '8.7%',
    featured: true,
    date: '2026-05-12'
  },
  {
    id: 'P-04',
    type: 'Videos',
    title: 'Minimalist Smart Watch Ad',
    coverUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    views: '23.8K',
    engagement: '15.6%',
    featured: false,
    date: '2026-05-05'
  },
  {
    id: 'P-05',
    type: 'Photos',
    title: 'Vogue Inspired Portraiture',
    coverUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    views: '3.1K likes',
    engagement: '9.4%',
    featured: false,
    date: '2026-04-28'
  },
  {
    id: 'P-06',
    type: 'Reels',
    title: 'Street Food Cinematic Story',
    coverUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    views: '215.1K',
    engagement: '22.3%',
    featured: true,
    date: '2026-04-24'
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 'R-01',
    clientName: 'Sarah Jenkins',
    avatar: 'SJ',
    rating: 5,
    comment: 'Alex is exceptionally talented! The reels he delivered blew up on our Instagram and got over 100k views in 3 days. Extremely professional editing style and quick turnaround.',
    bookingType: 'Cinematic Reel',
    date: '2026-05-30'
  },
  {
    id: 'R-02',
    clientName: 'Apex Tech Solutions',
    avatar: 'AT',
    rating: 5,
    comment: 'Impeccable lighting and product composition. Alex captured the minimalist tech aesthetic we wanted perfectly. Recommended for any brand launches.',
    bookingType: 'Product Showcase',
    date: '2026-05-29'
  },
  {
    id: 'R-03',
    clientName: 'James Henderson',
    avatar: 'JH',
    rating: 4.8,
    comment: 'Great eye for detail during our lifestyle shoot. Communication was solid, and he was very accommodating to our direction edits. Will work together again.',
    bookingType: 'Lifestyle Portrait',
    date: '2026-05-10'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'N-01',
    type: 'booking_update',
    title: 'New Booking Request',
    message: 'Nova Fitness App requested a Gym Promo Video for June 8.',
    time: '2 hours ago',
    read: false
  },
  {
    id: 'N-02',
    type: 'reminder',
    title: 'Upcoming Shoot Tomorrow',
    message: 'Your shoot with Sarah Jenkins at Downtown Arts District starts tomorrow at 10:00 AM.',
    time: '5 hours ago',
    read: false
  },
  {
    id: 'N-03',
    type: 'announcement',
    title: 'Algorithm Update Insights',
    message: 'Check out the new Creator Studio guide on optimizing 9:16 video lengths for current trends.',
    time: '1 day ago',
    read: true
  },
  {
    id: 'N-04',
    type: 'support',
    title: 'Payout Account Verified',
    message: 'Your custom Stripe express connection setup has been successfully linked and verified.',
    time: '3 days ago',
    read: true
  }
];

export const AppProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'dark'; // default premium dark theme
  });

  // Bookings state
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('r2r_bookings');
    return saved ? JSON.parse(saved) : DEFAULT_BOOKINGS;
  });

  // Portfolio state
  const [portfolio, setPortfolio] = useState(() => {
    const saved = localStorage.getItem('r2r_portfolio');
    return saved ? JSON.parse(saved) : DEFAULT_PORTFOLIO;
  });

  // Earnings balance
  const [earnings, setEarnings] = useState(() => {
    const saved = localStorage.getItem('r2r_earnings');
    return saved ? JSON.parse(saved) : {
      balance: 1850,
      pending: 1200,
      completed: 4550,
      withdrawals: [
        { id: 'W-01', date: '2026-05-25', amount: 1500, status: 'Completed', method: 'Stripe Instant' },
        { id: 'W-02', date: '2026-05-10', amount: 1200, status: 'Completed', method: 'Direct Bank Transfer' }
      ]
    };
  });

  // Availability / Calendar
  const [availability, setAvailability] = useState(() => {
    const saved = localStorage.getItem('r2r_availability');
    return saved ? JSON.parse(saved) : {
      blockedDates: ['2026-06-10', '2026-06-11', '2026-06-18'],
      vacationMode: false,
      workingHours: { start: '09:00', end: '18:00' }
    };
  });

  // Reviews feed
  const [reviews] = useState(DEFAULT_REVIEWS);

  // Notifications
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('r2r_notifications');
    return saved ? JSON.parse(saved) : DEFAULT_NOTIFICATIONS;
  });

  // Profile data
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('r2r_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Alex Rivera',
      title: 'Premium Cinematic Reel Maker',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
      bio: 'Helping brands and creators tell their story through high-fidelity vertical videos, active motion clips, and stunning urban photography.',
      languages: ['English', 'Spanish'],
      experience: '5+ Years',
      equipment: ['Sony A7SIII', 'DJI Mavic 3 Pro', 'Tamron 28-75mm f2.8', 'Ronin S3 Pro', 'Aputure 120D MkII'],
      certificates: ['FAA Part 107 Drone License', 'Premiere Pro Certified Specialist'],
      socialLinks: {
        instagram: 'instagram.com/alexrivera_reel',
        youtube: 'youtube.com/c/alexriveravideo',
        tiktok: 'tiktok.com/@alexrivera_reel'
      },
      portfolioLinks: {
        vimeo: 'vimeo.com/alexrivera',
        personal: 'alexriveracreative.co'
      },
      verified: true
    };
  });

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('r2r_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('r2r_portfolio', JSON.stringify(portfolio));
  }, [portfolio]);

  useEffect(() => {
    localStorage.setItem('r2r_earnings', JSON.stringify(earnings));
  }, [earnings]);

  useEffect(() => {
    localStorage.setItem('r2r_availability', JSON.stringify(availability));
  }, [availability]);

  useEffect(() => {
    localStorage.setItem('r2r_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('r2r_profile', JSON.stringify(profile));
  }, [profile]);

  // Actions
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const acceptBooking = (bookingId) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        // Add notification
        addNotification('booking_update', 'Booking Confirmed', `You have accepted the booking from ${b.clientName}.`);
        return { ...b, status: 'Confirmed' };
      }
      return b;
    }));
  };

  const startShoot = (bookingId) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        addNotification('booking_update', 'Shoot Started', `The shoot for ${b.clientName} is now in progress.`);
        return { ...b, status: 'In Progress' };
      }
      return b;
    }));
  };

  const uploadContent = (bookingId, fileDetails) => {
    // Mimic content upload
    addNotification('booking_update', 'Content Uploaded', `Successfully uploaded files for booking ${bookingId}.`);
    // Add item to portfolio as a showcase mock
    const randomImg = 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&q=80';
    const newPortItem = {
      id: `P-${Date.now()}`,
      type: 'Reels',
      title: `Project ${bookingId} Deliverable`,
      coverUrl: randomImg,
      views: '0 (New)',
      engagement: '0%',
      featured: false,
      date: new Date().toISOString().split('T')[0]
    };
    setPortfolio(prev => [newPortItem, ...prev]);
  };

  const markCompleted = (bookingId) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        // Credit the balance
        setEarnings(prevEarnings => {
          const updatedCompleted = prevEarnings.completed + b.price;
          const updatedBalance = prevEarnings.balance + b.price;
          const updatedPending = Math.max(0, prevEarnings.pending - b.price);
          return {
            ...prevEarnings,
            balance: updatedBalance,
            completed: updatedCompleted,
            pending: updatedPending
          };
        });
        addNotification('booking_update', 'Booking Completed', `Earnings of ₹${b.price} have been credited to your balance.`);
        return { ...b, status: 'Completed' };
      }
      return b;
    }));
  };

  const withdrawEarnings = (amount) => {
    if (amount <= earnings.balance) {
      setEarnings(prev => ({
        ...prev,
        balance: prev.balance - amount,
        withdrawals: [
          {
            id: `W-${Date.now()}`,
            date: new Date().toISOString().split('T')[0],
            amount: amount,
            status: 'Completed',
            method: 'Stripe Instant Transfer'
          },
          ...prev.withdrawals
        ]
      }));
      addNotification('support', 'Withdrawal Processed', `₹${amount} was successfully withdrawn to Stripe.`);
      return true;
    }
    return false;
  };

  const addPortfolioItem = (item) => {
    const newItem = {
      id: `P-${Date.now()}`,
      ...item,
      views: item.type === 'Photos' ? '0 likes' : '0 views',
      engagement: '0%',
      featured: false,
      date: new Date().toISOString().split('T')[0]
    };
    setPortfolio(prev => [newItem, ...prev]);
  };

  const deletePortfolioItem = (id) => {
    setPortfolio(prev => prev.filter(item => item.id !== id));
  };

  const toggleFeaturePortfolio = (id) => {
    setPortfolio(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, featured: !item.featured };
      }
      return item;
    }));
  };

  const toggleDateBlocked = (dateStr) => {
    setAvailability(prev => {
      const isBlocked = prev.blockedDates.includes(dateStr);
      const newBlocked = isBlocked
        ? prev.blockedDates.filter(d => d !== dateStr)
        : [...prev.blockedDates, dateStr];
      return { ...prev, blockedDates: newBlocked };
    });
  };

  const toggleVacationMode = () => {
    setAvailability(prev => ({ ...prev, vacationMode: !prev.vacationMode }));
  };

  const updateWorkingHours = (start, end) => {
    setAvailability(prev => ({
      ...prev,
      workingHours: { start, end }
    }));
  };

  const addNotification = (type, title, message) => {
    const newNotif = {
      id: `N-${Date.now()}`,
      type,
      title,
      message,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const updateProfile = (updatedFields) => {
    setProfile(prev => ({ ...prev, ...updatedFields }));
  };

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      bookings,
      acceptBooking,
      startShoot,
      uploadContent,
      markCompleted,
      portfolio,
      addPortfolioItem,
      deletePortfolioItem,
      toggleFeaturePortfolio,
      earnings,
      withdrawEarnings,
      availability,
      toggleDateBlocked,
      toggleVacationMode,
      updateWorkingHours,
      reviews,
      notifications,
      markAllNotificationsRead,
      clearNotification,
      profile,
      updateProfile
    }}>
      {children}
    </AppContext.Provider>
  );
};
