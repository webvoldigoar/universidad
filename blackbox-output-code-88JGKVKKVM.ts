"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import {
  ChevronLeft,
  Search,
  Home,
  Download,
  User,
  Heart,
  Share2,
  Eye,
  EyeOff,
  Calendar,
  Clock,
  Film,
  Check,
  X,
  Edit,
  ChevronRight,
  Bell,
  Globe,
  Trash2,
  Shield,
  HelpCircle,
  Info,
  LogOut,
  Menu,
  Star,
  MapPin,
  Plus,
  Ticket,
  CreditCard,
  History,
  TrendingUp,
  Play,
  Bookmark,
  AlertCircle,
  Loader2,
} from "lucide-react";

type Screen =
  | "splash"
  | "register"
  | "login"
  | "home"
  | "search"
  | "movieDetail"
  | "dateTimeSelection"
  | "seatSelection"
  | "snackSelection"
  | "payment"
  | "confirmation"
  | "ticket"
  | "profile"
  | "vip"
  | "resetPassword"
  | "editProfile"
  | "createPassword"
  | "searchResults"
  | "paymentSuccess"
  | "logoutConfirm"
  | "favorites"
  | "bookingHistory"
  | "cinemaSelection";

interface Movie {
  id: number;
  title: string;
  year: number;
  duration: number;
  rating: number;
  genre: string;
  type: "Movie" | "Series";
  isPremium: boolean;
  posterUrl: string;
  backdropUrl: string;
  storyline: string;
  pgRating: string;
  isFavorite?: boolean;
  userRating?: number;
}

interface Seat {
  row: string;
  number: number;
  status: "available" | "occupied" | "selected";
  type: "standard" | "vip" | "premium";
  price: number;
}

interface PaymentMethod {
  id: number;
  type: "visa" | "mastercard";
  last4: string;
  selected: boolean;
}

interface Cinema {
  id: number;
  name: string;
  location: string;
  distance: string;
}

interface TimeSlot {
  id: number;
  time: string;
  available: boolean;
}

interface Snack {
  id: number;
  name: string;
  price: number;
  image: string;
  selected: boolean;
  quantity: number;
}

interface BookingHistory {
  id: number;
  movie: Movie;
  date: string;
  time: string;
  cinema: string;
  seats: string[];
  total: number;
  qrCode: string;
}

interface Toast {
  id: number;
  message: string;
  type: "success" | "error" | "info";
}

const CineColombia = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [showPassword, setShowPassword] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [activeTab, setActiveTab] = useState("home");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState<TimeSlot | null>(null);
  const [selectedCinema, setSelectedCinema] = useState<Cinema | null>(null);
  const [selectedSnacks, setSelectedSnacks] = useState<Snack[]>([]);
  const [bookingHistory, setBookingHistory] = useState<BookingHistory[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [loyaltyPoints, setLoyaltyPoints] = useState(2500);

  const [formData, setFormData] = useState({
    name: "Tiffany",
    email: "Tiffanyjearsey@gmail.com",
    password: "",
    phone: "+57 30526548756",
  });

  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  // Toast notification system
  const showToast = useCallback((message: string, type: "success" | "error" | "info" = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const movies: Movie[] = [
    {
      id: 1,
      title: "Spider-Man No Way Home",
      year: 2021,
      duration: 148,
      rating: 4.5,
      genre: "Action",
      type: "Movie",
      isPremium: true,
      posterUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/aa597c45-ae5f-465a-a4e3-fac91a70b8d4.png",
      backdropUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3c81317e-4ab0-4b54-ab94-56db29f8c6a8.png",
      storyline: "For the first time in the cinematic history of Spider-Man, our friendly neighborhood hero's identity is revealed, bringing his Super Hero responsibilities into conflict with his normal life and putting those he cares about most at risk.",
      pgRating: "PG-13",
      isFavorite: false,
      userRating: 0,
    },
    {
      id: 2,
      title: "The Jungle Waiting",
      year: 2021,
      duration: 148,
      rating: 4.5,
      genre: "Action",
      type: "Movie",
      isPremium: true,
      posterUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/dedcae5a-df19-4bbb-9dfa-93e941b7574d.png",
      backdropUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f389158d-25a3-48ca-bfc7-bfd3f5e4dc95.png",
      storyline: "An epic adventure through the jungle where survival is the ultimate test.",
      pgRating: "PG-13",
      isFavorite: false,
      userRating: 0,
    },
    {
      id: 3,
      title: "Life of PI",
      year: 2021,
      duration: 148,
      rating: 4.5,
      genre: "Action",
      type: "Movie",
      isPremium: true,
      posterUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5b0197bc-56f8-48e0-9f7d-1fa52848863e.png",
      backdropUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/042f46ad-94d4-4e5f-b90c-c07a11932e81.png",
      storyline: "A young man survives a disaster at sea and is hurtled into an epic journey of adventure.",
      pgRating: "PG-13",
      isFavorite: true,
      userRating: 5,
    },
    {
      id: 4,
      title: "Riverdale",
      year: 2021,
      duration: 148,
      rating: 4.5,
      genre: "Drama",
      type: "Series",
      isPremium: false,
      posterUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fbba24b9-54db-470d-ac8f-f262d61bb0a3.png",
      backdropUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/dbd65311-a8cf-4ca7-a188-9fbf2cafab59.png",
      storyline: "A subversive take on Archie and his friends, exploring small town life.",
      pgRating: "PG-13",
      isFavorite: false,
      userRating: 0,
    },
    {
      id: 5,
      title: "Black Panther: Wakanda Forever",
      year: 2022,
      duration: 161,
      rating: 4.5,
      genre: "Action",
      type: "Movie",
      isPremium: true,
      posterUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/def6346f-4ca6-459b-8d7d-9756e68904c3.png",
      backdropUrl: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b1500e8b-de6a-4a4a-9726-2921f548fee1.png",
      storyline: "Queen Ramonda, Shuri, M'Baku, Okoye and the Dora Milaje fight to protect their nation.",
      pgRating: "PG-13",
      isFavorite: true,
      userRating: 4,
    },
  ];

  const cinemas: Cinema[] = [
    { id: 1, name: "Cine Colombia Andino", location: "Cra. 11 #82-71", distance: "2.5 km" },
    { id: 2, name: "Cine Colombia Unicentro", location: "Av. 15 #124-30", distance: "5.8 km" },
    { id: 3, name: "Cine Colombia Gran Estación", location: "Av. 26 #62-47", distance: "8.2 km" },
  ];

  const timeSlots: TimeSlot[] = [
    { id: 1, time: "10:00 AM", available: true },
    { id: 2, time: "12:30 PM", available: true },
    { id: 3, time: "3:00 PM", available: false },
    { id: 4, time: "5:30 PM", available: true },
    { id: 5, time: "7:30 PM", available: true },
    { id: 6, time: "10:00 PM", available: true },
  ];

  const snacks: Snack[] = [
    {
      id: 1,
      name: "Combo Clásico",
      price: 18000,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7f517b5a-a86a-4877-9c01-9861067a4f47.png",
      selected: false,
      quantity: 0,
    },
    {
      id: 2,
      name: "Combo Familiar",
      price: 35000,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7baf4cd5-7e5a-49aa-b2af-adc5bd82d934.png",
      selected: false,
      quantity: 0,
    },
    {
      id: 3,
      name: "Nachos Supreme",
      price: 15000,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f65a7f49-d6fc-4152-9532-1cb33965b8fc.png",
      selected: false,
      quantity: 0,
    },
    {
      id: 4,
      name: "Hot Dog",
      price: 12000,
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e6b89580-319a-47fc-8cdc-c10ec7404a39.png",
      selected: false,
      quantity: 0,
    },
  ];

  const paymentMethods: PaymentMethod[] = [
    { id: 1, type: "visa", last4: "87652", selected: true },
    { id: 2, type: "mastercard", last4: "87652", selected: false },
  ];

  const generateSeats = (): Seat[] => {
    const seats: Seat[] = [];
    const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
    rows.forEach((row, rowIndex) => {
      for (let i = 1; i <= 16; i++) {
        const type = rowIndex < 2 ? "premium" : rowIndex < 5 ? "vip" : "standard";
        const price = type === "premium" ? 25000 : type === "vip" ? 20000 : 15000;
        seats.push({
          row,
          number: i,
          status: Math.random() > 0.7 ? "occupied" : "available",
          type,
          price,
        });
      }
    });
    return seats;
  };

  const [seats] = useState<Seat[]>(generateSeats());

  const filteredMovies = movies.filter(
    (movie) =>
      (selectedCategory === "Todos" || movie.genre === selectedCategory) &&
      (searchQuery === "" ||
        movie.title.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleFavorite = (movieId: number) => {
    const movieIndex = movies.findIndex(m => m.id === movieId);
    if (movieIndex !== -1) {
      movies[movieIndex].isFavorite = !movies[movieIndex].isFavorite;
      showToast(
        movies[movieIndex].isFavorite ? "Agregado a favoritos" : "Eliminado de favoritos",
        "success"
      );
    }
  };

  const toggleSeatSelection = (seat: Seat) => {
    if (seat.status === "occupied") return;
    const isSelected = selectedSeats.some(
      (s) => s.row === seat.row && s.number === seat.number
    );
    if (isSelected) {
      setSelectedSeats(
        selectedSeats.filter((s) => !(s.row === seat.row && s.number === seat.number))
      );
    } else {
      if (selectedSeats.length >= 10) {
        showToast("Máximo 10 asientos por compra", "error");
        return;
      }
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validateForm = () => {
    const errors = {
      name: "",
      email: "",
      password: "",
      phone: "",
    };

    if (formData.name.length < 3) {
      errors.name = "El nombre debe tener al menos 3 caracteres";
    }

    if (!validateEmail(formData.email)) {
      errors.email = "Correo electrónico inválido";
    }

    if (formData.password.length < 6) {
      errors.password = "La contraseña debe tener al menos 6 caracteres";
    }

    if (formData.phone.length < 10) {
      errors.phone = "Número de teléfono inválido";
    }

    setFormErrors(errors);
    return !Object.values(errors).some(error => error !== "");
  };

  useEffect(() => {
    if (currentScreen === "splash") {
      const timer = setTimeout(() => {
        setCurrentScreen("register");
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // Toast Component
  const ToastContainer = () => (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-slide-in ${
            toast.type === "success"
              ? "bg-green-500 text-white"
              : toast.type === "error"
              ? "bg-red-500 text-white"
              : "bg-cyan-400 text-slate-900"
          }`}
        >
          {toast.type === "success" && <Check className="w-5 h-5" />}
          {toast.type === "error" && <X className="w-5 h-5" />}
          {toast.type === "info" && <Info className="w-5 h-5" />}
          <span className="font-semibold">{toast.message}</span>
        </div>
      ))}
    </div>
  );

  const SplashScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
      <div className="text-center animate-pulse">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-cyan-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
            <Film className="w-16 h-16 text-white" />
          </div>
        </div>
        <h1 className="text-white text-4xl font-bold tracking-widest mb-2">
          CINE COLOMBIA
        </h1>
        <p className="text-cyan-400 text-sm">Tu experiencia cinematográfica</p>
      </div>
    </div>
  );

  const RegisterScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <button
        onClick={() => setCurrentScreen("login")}
        className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="max-w-md mx-auto">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-orange-500 bg-clip-text text-transparent">
          Iniciemos
        </h1>
        <p className="text-slate-400 mb-8">
          Las mejores películas en cartelera esperan por ti
        </p>

        <div className="space-y-5">
          <div>
            <Label className="text-white mb-2 block">Nombre</Label>
            <Input
              placeholder="Tu nombre completo"
              className={`bg-slate-800/50 border ${
                formErrors.name ? "border-red-500" : "border-slate-700"
              } text-white placeholder:text-slate-500 focus:border-cyan-400 transition-colors`}
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                setFormErrors({ ...formErrors, name: "" });
              }}
            />
            {formErrors.name && (
              <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {formErrors.name}
              </p>
            )}
          </div>

          <div>
            <Label className="text-white mb-2 block">Correo Electrónico</Label>
            <Input
              type="email"
              placeholder="correo@ejemplo.com"
              className={`bg-slate-800/50 border ${
                formErrors.email ? "border-red-500" : "border-slate-700"
              } text-white placeholder:text-slate-500 focus:border-cyan-400 transition-colors`}
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value });
                setFormErrors({ ...formErrors, email: "" });
              }}
            />
            {formErrors.email && (
              <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {formErrors.email}
              </p>
            )}
          </div>

          <div>
            <Label className="text-white mb-2 block">Contraseña</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Mínimo 6 caracteres"
                className={`bg-slate-800/50 border ${
                  formErrors.password ? "border-red-500" : "border-slate-700"
                } text-white placeholder:text-slate-500 pr-12 focus:border-cyan-400 transition-colors`}
                value={formData.password}
                onChange={(e) => {
                  setFormData({ ...formData, password: e.target.value });
                  setFormErrors({ ...formErrors, password: "" });
                }}
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400 transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {formErrors.password && (
              <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                {formErrors.password}
              </p>
            )}
          </div>

          <div className="flex items-start gap-3 pt-4">
            <input
              type="checkbox"
              className="w-5 h-5 mt-0.5 rounded border-slate-700 bg-slate-800 text-cyan-400 focus:ring-cyan-400"
            />
            <p className="text-sm text-slate-400 leading-relaxed">
              Yo acepto los{" "}
              <span className="text-cyan-400 hover:underline cursor-pointer">
                Términos y condiciones
              </span>{" "}
              y{" "}
              <span className="text-cyan-400 hover:underline cursor-pointer">
                Políticas de privacidad
              </span>
            </p>
          </div>

          <Button
            onClick={() => {
              if (validateForm()) {
                setIsLoading(true);
                setTimeout(() => {
                  setIsLoading(false);
                  showToast("¡Registro exitoso!", "success");
                  setCurrentScreen("home");
                }, 1500);
              }
            }}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-6 rounded-full text-lg shadow-lg shadow-cyan-500/50 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              "Registrarte"
            )}
          </Button>

          <p className="text-center text-slate-400 pt-4">
            ¿Ya tienes cuenta?{" "}
            <button
              onClick={() => setCurrentScreen("login")}
              className="text-cyan-400 font-semibold hover:underline"
            >
              Iniciar Sesión
            </button>
          </p>
        </div>
      </div>
    </div>
  );

  const LoginScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <button
        onClick={() => setCurrentScreen("register")}
        className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="max-w-md mx-auto">
        <h1 className="text-4xl font-bold mb-2">Hi, Tiffany</h1>
        <p className="text-slate-400 mb-12">Bienvenid@ por favor ingresa tus datos.</p>

        <div className="space-y-6">
          <div>
            <Label className="text-white mb-2 block">Correo</Label>
            <Input
              type="email"
              placeholder="Tiffanyjearsey@gmail.com"
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-cyan-400"
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Contraseña</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="........................"
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 pr-12 focus:border-cyan-400"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="text-right">
            <button
              onClick={() => setCurrentScreen("resetPassword")}
              className="text-cyan-400 text-sm hover:underline"
            >
              ¿Olvidaste la contraseña?
            </button>
          </div>

          <Button
            onClick={() => {
              setIsLoading(true);
              setTimeout(() => {
                setIsLoading(false);
                showToast("¡Bienvenido de nuevo!", "success");
                setCurrentScreen("home");
              }, 1500);
            }}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-6 rounded-full text-lg shadow-lg shadow-cyan-500/50"
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              "Iniciar Sesión"
            )}
          </Button>
        </div>
      </div>
    </div>
  );

  const HomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-24" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <div className="p-6">
        {/* Header with Loyalty Points */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/52889d88-068a-4c9b-91fd-0aae2d28f294.png"
              alt="Profile photo of user Tiffany with smiling expression"
              className="w-12 h-12 rounded-full ring-2 ring-cyan-400/50"
            />
            <div>
              <h2 className="text-xl font-bold">Hola, Tiffany</h2>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-orange-500" />
                <span className="text-orange-500 font-semibold">
                  {loyaltyPoints.toLocaleString()} pts
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setCurrentScreen("favorites")}
            className="p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
          >
            <Heart className="w-6 h-6 text-red-500 fill-red-500" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar películas, series..."
            className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 pl-12 pr-16 text-white placeholder:text-slate-500 focus:border-cyan-400 transition-colors"
            onClick={() => setCurrentScreen("search")}
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Featured Movie Banner */}
        <div className="mb-8 overflow-hidden rounded-2xl shadow-2xl">
          <div className="relative h-80 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f42719d9-490b-4bd7-a2e5-284f7f11f54e.png"
              alt="Movie poster featuring Black Panther Wakanda Forever with characters in traditional Wakandan attire against dramatic sky"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                ESTRENO
              </span>
              <h3 className="text-2xl font-bold mb-2">Black Panther: Wakanda Forever</h3>
              <p className="text-sm text-slate-300 mb-4">Estreno: Marzo 2 del 2022</p>
              <Button className="bg-cyan-400 hover:bg-cyan-500 text-slate-900 font-semibold rounded-full px-8">
                <Play className="w-4 h-4 mr-2" />
                Ver trailer
              </Button>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="mb-6">
          <h3 className="text-xl font-bold mb-4">Categorías</h3>
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {["Todos", "Action", "Comedia", "Animacion", "Romance", "Drama"].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 shadow-lg shadow-cyan-500/50"
                    : "bg-slate-800/50 border border-slate-700 text-white hover:border-cyan-400"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Latest Releases */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold">Últimos Estrenos</h3>
          <button className="text-cyan-400 text-sm font-semibold hover:underline">
            Ver todos
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {filteredMovies.slice(0, 4).map((movie) => (
            <Card
              key={movie.id}
              className="bg-slate-800/50 border border-slate-700 hover:border-cyan-400 cursor-pointer overflow-hidden transition-all hover:shadow-lg hover:shadow-cyan-500/20 group"
              onClick={() => {
                setSelectedMovie(movie);
                setCurrentScreen("movieDetail");
              }}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={movie.posterUrl}
                    alt={`${movie.title} movie poster`}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 flex items-center gap-1 bg-orange-500 px-2 py-1 rounded-lg shadow-lg">
                    <Star className="w-4 h-4 text-white fill-white" />
                    <span className="text-white font-bold text-sm">{movie.rating}</span>
                  </div>
                  {movie.isPremium && (
                    <div className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 text-xs font-bold px-2 py-1 rounded-lg">
                      VIP
                    </div>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(movie.id);
                    }}
                    className="absolute bottom-2 right-2 p-2 bg-slate-900/80 backdrop-blur-sm rounded-full hover:bg-slate-800 transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        movie.isFavorite
                          ? "text-red-500 fill-red-500"
                          : "text-white"
                      }`}
                    />
                  </button>
                </div>
                <div className="p-3">
                  <h4 className="font-semibold text-white mb-1 line-clamp-1">
                    {movie.title}
                  </h4>
                  <p className="text-slate-400 text-xs">{movie.genre}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <button
            onClick={() => setCurrentScreen("bookingHistory")}
            className="bg-slate-800/50 border border-slate-700 hover:border-cyan-400 p-4 rounded-xl transition-all"
          >
            <History className="w-6 h-6 text-cyan-400 mb-2" />
            <p className="text-sm font-semibold">Mis Reservas</p>
          </button>
          <button
            onClick={() => setCurrentScreen("vip")}
            className="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-xl transition-all hover:shadow-lg"
          >
            <Star className="w-6 h-6 text-white mb-2" />
            <p className="text-sm font-semibold">Hazte VIP</p>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );

  const SearchScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-24" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <div className="p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar películas, actores, géneros..."
              className="w-full bg-slate-800/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-slate-500 focus:border-cyan-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
          <button
            onClick={() => setCurrentScreen("home")}
            className="text-cyan-400 font-semibold hover:underline"
          >
            Cancelar
          </button>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {["Todos", "Action", "Comedia", "Animacion", "Romance", "Drama"].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900"
                    : "bg-slate-800/50 border border-slate-700 text-white hover:border-cyan-400"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Search Results */}
        {searchQuery && (
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-4">
              Resultados ({filteredMovies.length})
            </h3>
            <div className="space-y-4">
              {filteredMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => {
                    setSelectedMovie(movie);
                    setCurrentScreen("movieDetail");
                  }}
                  className="flex gap-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 p-4 rounded-xl cursor-pointer transition-all"
                >
                  <img
                    src={movie.posterUrl}
                    alt={`${movie.title} movie poster`}
                    className="w-20 h-28 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    {movie.isPremium && (
                      <span className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full mb-2">
                        Premium
                      </span>
                    )}
                    <h4 className="font-bold text-lg mb-2">{movie.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-slate-400 mb-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{movie.year}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{movie.duration} min</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 border border-cyan-400 text-cyan-400 rounded text-xs">
                        {movie.pgRating}
                      </span>
                      <span className="text-slate-400 text-sm">{movie.genre}</span>
                      <span className="text-slate-400 text-sm">• {movie.type}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trending */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold">Tendencias</h3>
            <button className="text-cyan-400 text-sm font-semibold hover:underline">
              Ver todos
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {movies.map((movie) => (
              <Card
                key={movie.id}
                className="bg-slate-800/50 border border-slate-700 hover:border-cyan-400 overflow-hidden cursor-pointer transition-all group"
                onClick={() => {
                  setSelectedMovie(movie);
                  setCurrentScreen("movieDetail");
                }}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img
                      src={movie.posterUrl}
                      alt={`${movie.title} movie poster`}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 flex items-center gap-1 bg-orange-500 px-2 py-1 rounded-lg">
                      <Star className="w-4 h-4 text-white fill-white" />
                      <span className="text-white font-bold text-sm">{movie.rating}</span>
                    </div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-semibold text-white mb-1 line-clamp-1">
                      {movie.title}
                    </h4>
                    <p className="text-slate-400 text-xs">{movie.genre}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );

  const MovieDetailScreen = () => {
    if (!selectedMovie) return null;

    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-24" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
        <div className="relative h-screen">
          <img
            src={selectedMovie.backdropUrl}
            alt={`${selectedMovie.title} full movie poster featuring main characters and dramatic scene composition`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />

          <button
            onClick={() => setCurrentScreen("home")}
            className="absolute top-6 left-6 p-2 bg-slate-900/80 backdrop-blur-sm rounded-full hover:bg-slate-800"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={() => toggleFavorite(selectedMovie.id)}
            className="absolute top-6 right-16 p-2 bg-slate-900/80 backdrop-blur-sm rounded-full hover:bg-slate-800"
          >
            <Heart
              className={`w-6 h-6 ${
                selectedMovie.isFavorite
                  ? "text-red-500 fill-red-500"
                  : "text-white"
              }`}
            />
          </button>

          <button className="absolute top-6 right-6 p-2 bg-slate-900/80 backdrop-blur-sm rounded-full hover:bg-slate-800">
            <Share2 className="w-6 h-6" />
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="flex items-center gap-2 mb-4">
              {selectedMovie.isPremium && (
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                  VIP
                </span>
              )}
              <span className="bg-cyan-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                {selectedMovie.pgRating}
              </span>
            </div>

            <h1 className="text-3xl font-bold mb-4">{selectedMovie.title}</h1>

            <div className="flex items-center gap-6 text-sm text-slate-300 mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{selectedMovie.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{selectedMovie.duration} min</span>
              </div>
              <div className="flex items-center gap-2">
                <Film className="w-5 h-5" />
                <span>{selectedMovie.genre}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2 bg-orange-500 px-4 py-2 rounded-lg">
                <Star className="w-6 h-6 text-white fill-white" />
                <span className="text-2xl font-bold">{selectedMovie.rating}</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => showToast("¡Gracias por tu calificación!", "success")}
                    className="p-1"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= (selectedMovie.userRating || 0)
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-slate-600"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <Button
                onClick={() => setCurrentScreen("cinemaSelection")}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-6 rounded-full flex items-center justify-center gap-2 shadow-lg"
              >
                <Ticket className="w-5 h-5" />
                <span>Comprar Boleta</span>
              </Button>
              <button className="p-4 bg-slate-800/80 backdrop-blur-sm rounded-full hover:bg-slate-700">
                <Download className="w-6 h-6" />
              </button>
              <button className="p-4 bg-slate-800/80 backdrop-blur-sm rounded-full hover:bg-slate-700">
                <Share2 className="w-6 h-6" />
              </button>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-3">Sinopsis</h3>
              <p className="text-slate-300 leading-relaxed line-clamp-4">
                {selectedMovie.storyline}
              </p>
              <button className="text-cyan-400 font-semibold mt-2 hover:underline">
                Leer más
              </button>
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    );
  };

  const CinemaSelectionScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <button
        onClick={() => setCurrentScreen("movieDetail")}
        className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-2">Selecciona el Cine</h1>
        <p className="text-slate-400 mb-8">Elige el cine más cercano a ti</p>

        <div className="space-y-4">
          {cinemas.map((cinema) => (
            <button
              key={cinema.id}
              onClick={() => {
                setSelectedCinema(cinema);
                showToast(`Cine ${cinema.name} seleccionado`, "success");
                setCurrentScreen("dateTimeSelection");
              }}
              className={`w-full p-6 rounded-xl transition-all ${
                selectedCinema?.id === cinema.id
                  ? "bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 shadow-lg shadow-cyan-500/50"
                  : "bg-slate-800/50 border border-slate-700 hover:border-cyan-400"
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-slate-900/50 rounded-lg">
                  <MapPin className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold text-lg mb-1">{cinema.name}</h3>
                  <p className={`text-sm mb-2 ${selectedCinema?.id === cinema.id ? "opacity-80" : "text-slate-400"}`}>
                    {cinema.location}
                  </p>
                  <p className={`text-sm font-semibold ${selectedCinema?.id === cinema.id ? "opacity-90" : "text-cyan-400"}`}>
                    {cinema.distance}
                  </p>
                </div>
                {selectedCinema?.id === cinema.id && (
                  <Check className="w-6 h-6" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const DateTimeSelectionScreen = () => {
    const dates = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() + i);
      return date;
    });

    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
        <button
          onClick={() => setCurrentScreen("cinemaSelection")}
          className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold mb-2">Fecha y Hora</h1>
          <p className="text-slate-400 mb-8">Selecciona cuándo quieres ver la película</p>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Fecha</h3>
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {dates.map((date, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedDate(date.toISOString());
                    showToast("Fecha seleccionada", "success");
                  }}
                  className={`flex-shrink-0 p-4 rounded-xl transition-all ${
                    selectedDate === date.toISOString()
                      ? "bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 shadow-lg"
                      : "bg-slate-800/50 border border-slate-700 hover:border-cyan-400"
                  }`}
                >
                  <p className="text-sm font-semibold mb-1">
                    {date.toLocaleDateString("es-ES", { weekday: "short" })}
                  </p>
                  <p className="text-2xl font-bold">
                    {date.getDate()}
                  </p>
                  <p className="text-xs opacity-80">
                    {date.toLocaleDateString("es-ES", { month: "short" })}
                  </p>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4">Hora</h3>
            <div className="grid grid-cols-3 gap-3">
              {timeSlots.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => {
                    if (slot.available) {
                      setSelectedTime(slot);
                      showToast(`Hora ${slot.time} seleccionada`, "success");
                    }
                  }}
                  disabled={!slot.available}
                  className={`p-4 rounded-xl transition-all ${
                    selectedTime?.id === slot.id
                      ? "bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-900 shadow-lg"
                      : slot.available
                      ? "bg-slate-800/50 border border-slate-700 hover:border-cyan-400"
                      : "bg-slate-800/30 border border-slate-700/50 opacity-50 cursor-not-allowed"
                  }`}
                >
                  <p className="font-bold">{slot.time}</p>
                  {!slot.available && (
                    <p className="text-xs mt-1 text-red-400">Agotado</p>
                  )}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={() => setCurrentScreen("seatSelection")}
            disabled={!selectedDate || !selectedTime}
            className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-6 rounded-full text-lg shadow-lg disabled:opacity-50"
          >
            Continuar
          </Button>
        </div>
      </div>
    );
  };

  const SeatSelectionScreen = () => {
    const selectedCount = selectedSeats.length;
    const total = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-32" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
        <div className="p-6">
          <button
            onClick={() => setCurrentScreen("dateTimeSelection")}
            className="mb-6 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="mb-6">
            <h1 className="text-2xl font-bold mb-2">Selecciona tus Asientos</h1>
            <p className="text-slate-400">{selectedMovie?.title} - Sala 3</p>
          </div>

          {/* Screen */}
          <div className="mb-8">
            <div className="h-2 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full mb-2" />
            <p className="text-center text-sm text-slate-400">PANTALLA</p>
          </div>

          {/* Seat Map */}
          <div className="mb-8 overflow-x-auto">
            <div className="min-w-max">
              {["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"].map((row, rowIndex) => (
                <div key={row} className="flex items-center gap-2 mb-2">
                  <span className="w-8 text-center text-sm font-bold">{row}</span>
                  <div className="flex gap-1">
                    {seats
                      .filter((s) => s.row === row)
                      .slice(0, 8)
                      .map((seat) => (
                        <button
                          key={`${seat.row}-${seat.number}`}
                          onClick={() => toggleSeatSelection(seat)}
                          disabled={seat.status === "occupied"}
                          className={`w-8 h-8 rounded-t-lg transition-all ${
                            seat.status === "occupied"
                              ? "bg-slate-700 cursor-not-allowed"
                              : selectedSeats.some(
                                  (s) => s.row === seat.row && s.number === seat.number
                                )
                              ? "bg-gradient-to-br from-cyan-400 to-cyan-500 shadow-lg shadow-cyan-500/50"
                              : seat.type === "premium"
                              ? "bg-yellow-600/50 hover:bg-yellow-600/70 border border-yellow-500"
                              : seat.type === "vip"
                              ? "bg-orange-600/50 hover:bg-orange-600/70 border border-orange-500"
                              : "bg-slate-600/50 hover:bg-slate-600/70 border border-slate-500"
                          }`}
                        />
                      ))}
                  </div>
                  <div className="w-8" />
                  <div className="flex gap-1">
                    {seats
                      .filter((s) => s.row === row)
                      .slice(8, 16)
                      .map((seat) => (
                        <button
                          key={`${seat.row}-${seat.number}`}
                          onClick={() => toggleSeatSelection(seat)}
                          disabled={seat.status === "occupied"}
                          className={`w-8 h-8 rounded-t-lg transition-all ${
                            seat.status === "occupied"
                              ? "bg-slate-700 cursor-not-allowed"
                              : selectedSeats.some(
                                  (s) => s.row === seat.row && s.number === seat.number
                                )
                              ? "bg-gradient-to-br from-cyan-400 to-cyan-500 shadow-lg shadow-cyan-500/50"
                              : seat.type === "premium"
                              ? "bg-yellow-600/50 hover:bg-yellow-600/70 border border-yellow-500"
                              : seat.type === "vip"
                              ? "bg-orange-600/50 hover:bg-orange-600/70 border border-orange-500"
                              : "bg-slate-600/50 hover:bg-slate-600/70 border border-slate-500"
                          }`}
                        />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mb-8 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-slate-600/50 border border-slate-500 rounded-t-lg" />
              <span className="text-sm">Estándar</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-600/50 border border-orange-500 rounded-t-lg" />
              <span className="text-sm">VIP</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-yellow-600/50 border border-yellow-500 rounded-t-lg" />
              <span className="text-sm">Premium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-t-lg" />
              <span className="text-sm">Seleccionado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-slate-700 rounded-t-lg" />
              <span className="text-sm">Ocupado</span>
            </div>
          </div>

          {/* Selected Seats Summary */}
          {selectedCount > 0 && (
            <div className="mb-6 p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Asientos seleccionados:</span>
                <span className="font-bold">{selectedCount}</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {selectedSeats.map((seat) => (
                  <span
                    key={`${seat.row}${seat.number}`}
                    className="px-3 py-1 bg-cyan-400 text-slate-900 rounded-full text-sm font-semibold"
                  >
                    {seat.row}{seat.number}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                <span className="text-lg font-bold">Total:</span>
                <span className="text-2xl font-bold text-cyan-400">
                  ${total.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          <Button
            onClick={() => setCurrentScreen("snackSelection")}
            disabled={selectedCount === 0}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-6 rounded-full text-lg shadow-lg disabled:opacity-50"
          >
            Continuar
          </Button>
        </div>
      </div>
    );
  };

  const SnackSelectionScreen = () => {
    const [localSnacks, setLocalSnacks] = useState(snacks);
    const snackTotal = localSnacks.reduce(
      (sum, snack) => sum + snack.price * snack.quantity,
      0
    );
    const seatTotal = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
    const total = seatTotal + snackTotal;

    const updateSnackQuantity = (id: number, delta: number) => {
      setLocalSnacks(
        localSnacks.map((snack) =>
          snack.id === id
            ? {
                ...snack,
                quantity: Math.max(0, snack.quantity + delta),
                selected: snack.quantity + delta > 0,
              }
            : snack
        )
      );
    };

    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-32" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
        <div className="p-6">
          <button
            onClick={() => setCurrentScreen("seatSelection")}
            className="mb-6 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-2">¿Algo para Comer?</h1>
            <p className="text-slate-400">Agrega snacks a tu compra</p>
          </div>

          <div className="space-y-4 mb-8">
            {localSnacks.map((snack) => (
              <div
                key={snack.id}
                className="flex items-center gap-4 p-4 bg-slate-800/50 border border-slate-700 rounded-xl"
              >
                <img
                  src={snack.image}
                  alt={`${snack.name} combo package with popcorn and drink`}
                  className="w-20 h-20 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-bold mb-1">{snack.name}</h4>
                  <p className="text-cyan-400 font-bold">
                    ${snack.price.toLocaleString()}
                  </p>
                </div>
                {snack.quantity === 0 ? (
                  <button
                    onClick={() => updateSnackQuantity(snack.id, 1)}
                    className="px-6 py-2 bg-cyan-400 text-slate-900 font-semibold rounded-full hover:bg-cyan-500"
                  >
                    Agregar
                  </button>
                ) : (
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => updateSnackQuantity(snack.id, -1)}
                      className="w-8 h-8 flex items-center justify-center bg-slate-700 rounded-full hover:bg-slate-600"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold">
                      {snack.quantity}
                    </span>
                    <button
                      onClick={() => updateSnackQuantity(snack.id, 1)}
                      className="w-8 h-8 flex items-center justify-center bg-cyan-400 text-slate-900 rounded-full hover:bg-cyan-500"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              setSelectedSnacks(localSnacks.filter((s) => s.selected));
              setCurrentScreen("payment");
            }}
            className="w-full mb-4 text-center text-cyan-400 font-semibold hover:underline"
          >
            Omitir
          </button>

          {/* Total Summary */}
          <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-slate-400">Boletas:</span>
              <span className="font-bold">${seatTotal.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-slate-700">
              <span className="text-slate-400">Snacks:</span>
              <span className="font-bold">${snackTotal.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold">Total:</span>
              <span className="text-2xl font-bold text-cyan-400">
                ${total.toLocaleString()}
              </span>
            </div>
          </div>

          <Button
            onClick={() => {
              setSelectedSnacks(localSnacks.filter((s) => s.selected));
              setCurrentScreen("payment");
            }}
            className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-6 rounded-full text-lg shadow-lg"
          >
            Continuar al Pago
          </Button>
        </div>
      </div>
    );
  };

  const PaymentScreen = () => {
    const seatTotal = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
    const snackTotal = selectedSnacks.reduce(
      (sum, snack) => sum + snack.price * snack.quantity,
      0
    );
    const subtotal = seatTotal + snackTotal;
    const discount = promoCode === "CINE2024" ? subtotal * 0.1 : 0;
    const total = subtotal - discount;

    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
        <button
          onClick={() => setCurrentScreen("snackSelection")}
          className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="max-w-md mx-auto">
          <h1 className="text-3xl font-bold mb-2">Método de Pago</h1>
          <p className="text-slate-400 mb-8">Completa tu compra de forma segura</p>

          {/* Order Summary */}
          <div className="mb-6 p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
            <h3 className="text-lg font-bold mb-4">Resumen de Compra</h3>
            <div className="space-y-3 mb-4 pb-4 border-b border-slate-700">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">
                  {selectedSeats.length} Boleta{selectedSeats.length > 1 ? "s" : ""}
                </span>
                <span className="font-semibold">${seatTotal.toLocaleString()}</span>
              </div>
              {snackTotal > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Snacks</span>
                  <span className="font-semibold">${snackTotal.toLocaleString()}</span>
                </div>
              )}
              {discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-green-400">Descuento</span>
                  <span className="text-green-400 font-semibold">
                    -${discount.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">Total:</span>
              <span className="text-2xl font-bold text-cyan-400">
                ${total.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Promo Code */}
          <div className="mb-6">
            <Label className="text-white mb-2 block">Código Promocional</Label>
            <div className="flex gap-2">
              <Input
                placeholder="Ingresa tu código"
                className="flex-1 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
              />
              <Button
                onClick={() => {
                  if (promoCode === "CINE2024") {
                    showToast("¡Código aplicado! 10% de descuento", "success");
                  } else {
                    showToast("Código inválido", "error");
                  }
                }}
                className="bg-cyan-400 hover:bg-cyan-500 text-slate-900 font-semibold"
              >
                Aplicar
              </Button>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="space-y-4 mb-6">
            <div className="relative p-6 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl border-2 border-cyan-400 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold">VISA</span>
                <div className="w-6 h-6 rounded-full border-2 border-cyan-400 bg-cyan-400 flex items-center justify-center">
                  <Check className="w-4 h-4 text-slate-900" />
                </div>
              </div>
              <p className="text-lg tracking-wider">•••• •••• •••• 87652</p>
            </div>

            <div className="relative p-6 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-cyan-400 cursor-pointer transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-red-500" />
                  <div className="w-8 h-8 rounded-full bg-orange-500 -ml-4" />
                  <span className="text-sm ml-2">mastercard</span>
                </div>
                <div className="w-6 h-6 rounded-full border-2 border-slate-600" />
              </div>
              <p className="text-lg tracking-wider">•••• •••• •••• 87652</p>
            </div>

            <button className="w-full p-6 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-2xl flex items-center justify-center gap-2 transition-all">
              <Plus className="w-5 h-5" />
              <span className="font-semibold">Agregar Método de Pago</span>
            </button>
          </div>

          <Button
            onClick={() => {
              setIsLoading(true);
              setTimeout(() => {
                setIsLoading(false);
                setCurrentScreen("paymentSuccess");
              }, 2000);
            }}
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-6 rounded-full text-lg shadow-lg shadow-cyan-500/50"
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              "Pagar Ahora"
            )}
          </Button>
        </div>
      </div>
    );
  };

  const PaymentSuccessScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white flex items-center justify-center p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <div className="max-w-md w-full text-center">
        <div className="relative mb-8 inline-block animate-scale-in">
          <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
            <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center">
              <Check className="w-16 h-16 text-white stroke-[3]" />
            </div>
          </div>
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-cyan-400 rounded-full animate-bounce" />
          <div className="absolute top-4 -right-2 w-3 h-3 bg-cyan-400 rounded-full animate-bounce delay-75" />
          <div className="absolute -bottom-2 left-8 w-3 h-3 bg-cyan-400 rounded-full animate-bounce delay-150" />
          <div className="absolute bottom-4 -right-4 w-4 h-4 bg-cyan-400 rounded-full animate-bounce delay-200" />
        </div>

        <h1 className="text-3xl font-bold mb-4">¡Pago Exitoso!</h1>
        <p className="text-slate-400 mb-8">
          Tu compra se ha procesado correctamente
        </p>

        <div className="flex gap-4">
          <Button
            onClick={() => setCurrentScreen("confirmation")}
            className="flex-1 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-4 rounded-full"
          >
            Ver Detalles
          </Button>
        </div>
      </div>
    </div>
  );

  const ConfirmationScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <button
        onClick={() => setCurrentScreen("home")}
        className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-12 text-center bg-gradient-to-r from-cyan-400 to-orange-500 bg-clip-text text-transparent">
          CONFIRMACIÓN
        </h1>

        <div className="mb-12 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-2xl">
              <Check className="w-20 h-20 text-white stroke-[3]" />
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6 text-center">¡Pago Confirmado!</h2>

        <p className="text-center text-slate-400 mb-8">
          Tu compra se ha procesado con éxito
        </p>

        <div className="space-y-4 mb-12 p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
          <div className="flex items-start">
            <span className="text-slate-400 w-32">Película:</span>
            <span className="text-cyan-400 font-semibold flex-1">
              {selectedMovie?.title ?? ""}
            </span>
          </div>
          <div className="flex items-start">
            <span className="text-slate-400 w-32">Cine:</span>
            <span className="text-cyan-400 font-semibold flex-1">
              {selectedCinema?.name ?? ""}
            </span>
          </div>
          <div className="flex items-start">
            <span className="text-slate-400 w-32">Fecha:</span>
            <span className="text-cyan-400 font-semibold flex-1">
              {selectedDate
                ? new Date(selectedDate).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })
                : ""}
            </span>
          </div>
          <div className="flex items-start">
            <span className="text-slate-400 w-32">Hora:</span>
            <span className="text-cyan-400 font-semibold flex-1">
              {selectedTime?.time ?? ""}
            </span>
          </div>
          <div className="flex items-start">
            <span className="text-slate-400 w-32">Asientos:</span>
            <span className="text-cyan-400 font-semibold flex-1">
              {selectedSeats.length > 0
                ? selectedSeats.map((s) => `${s.row}${s.number}`).join(", ")
                : ""}
            </span>
          </div>
        </div>

        <Button
          onClick={() => setCurrentScreen("ticket")}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold py-6 rounded-full text-lg shadow-lg"
        >
          Ver Ticket
        </Button>
      </div>
    </div>
  );

  const TicketScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6 pb-24" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <div className="max-w-md mx-auto">
        <div className="border-2 border-dashed border-cyan-400/50 rounded-3xl p-8 mb-8 bg-slate-800/30 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-8 justify-center">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-lg flex items-center justify-center shadow-lg">
              <Film className="w-6 h-6 text-white" />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold">Ticket Virtual</h2>
              <p className="text-sm text-slate-400">Entrada Digital</p>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-start">
              <span className="text-slate-400 w-32 text-sm">Película:</span>
              <span className="text-cyan-400 font-semibold flex-1">
                {selectedMovie?.title ?? ""}
              </span>
            </div>
            <div className="flex items-start">
              <span className="text-slate-400 w-32 text-sm">Cine:</span>
              <span className="text-cyan-400 font-semibold flex-1">
                {selectedCinema?.name ?? ""}
              </span>
            </div>
            <div className="flex items-start">
              <span className="text-slate-400 w-32 text-sm">Fecha:</span>
              <span className="text-cyan-400 font-semibold flex-1">
                {selectedDate
                  ? new Date(selectedDate).toLocaleDateString("es-ES", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : ""}
              </span>
            </div>
            <div className="flex items-start">
              <span className="text-slate-400 w-32 text-sm">Hora:</span>
              <span className="text-cyan-400 font-semibold flex-1">
                {selectedTime?.time ?? ""}
              </span>
            </div>
            <div className="flex items-start">
              <span className="text-slate-400 w-32 text-sm">Sala:</span>
              <span className="text-cyan-400 font-semibold flex-1">5</span>
            </div>
            <div className="flex items-start">
              <span className="text-slate-400 w-32 text-sm">Asientos:</span>
              <span className="text-cyan-400 font-semibold flex-1">
                {selectedSeats.length > 0
                  ? selectedSeats.map((s) => `${s.row}${s.number}`).join(", ")
                  : ""}
              </span>
            </div>
          </div>

          <div className="bg-[rgb(31,29,43)] rounded-2xl p-8 flex items-center justify-center">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/29eede4e-6039-4112-9860-36e30e0f16ac.png"
              alt="QR code for movie ticket verification containing booking details for cinema entry"
              className="w-48 h-48"
            />
          </div>
          <p className="text-center text-slate-400 text-xs mt-4">
            Presenta este código en la entrada
          </p>
        </div>

        <div className="flex gap-4">
          <Button
            onClick={() => {
              showToast("Ticket compartido", "success");
            }}
            className="flex-1 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-4 rounded-full"
          >
            <Share2 className="w-5 h-5 mr-2" />
            Compartir
          </Button>
          <Button
            onClick={() => {
              showToast("Descargando ticket...", "info");
            }}
            className="flex-1 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 text-white font-semibold py-4 rounded-full"
          >
            <Download className="w-5 h-5 mr-2" />
            Descargar
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );

  const FavoritesScreen = () => {
    const favoriteMovies = movies.filter((m) => m.isFavorite);

    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-24" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
        <div className="p-6">
          <button
            onClick={() => setCurrentScreen("home")}
            className="mb-6 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <h1 className="text-3xl font-bold mb-8">Mis Favoritos</h1>

          {favoriteMovies.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <p className="text-slate-400">
                No tienes películas favoritas aún
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {favoriteMovies.map((movie) => (
                <Card
                  key={movie.id}
                  className="bg-slate-800/50 border border-slate-700 hover:border-cyan-400 cursor-pointer overflow-hidden transition-all group"
                  onClick={() => {
                    setSelectedMovie(movie);
                    setCurrentScreen("movieDetail");
                  }}
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img
                        src={movie.posterUrl}
                        alt={`${movie.title} movie poster`}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 flex items-center gap-1 bg-orange-500 px-2 py-1 rounded-lg">
                        <Star className="w-4 h-4 text-white fill-white" />
                        <span className="text-white font-bold text-sm">
                          {movie.rating}
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(movie.id);
                        }}
                        className="absolute bottom-2 right-2 p-2 bg-slate-900/80 backdrop-blur-sm rounded-full"
                      >
                        <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                      </button>
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold text-white mb-1 line-clamp-1">
                        {movie.title}
                      </h4>
                      <p className="text-slate-400 text-xs">{movie.genre}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <BottomNav />
      </div>
    );
  };

  const BookingHistoryScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-24" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <div className="p-6">
        <button
          onClick={() => setCurrentScreen("home")}
          className="mb-6 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <h1 className="text-3xl font-bold mb-8">Mis Reservas</h1>

        {bookingHistory.length === 0 ? (
          <div className="text-center py-16">
            <Ticket className="w-16 h-16 text-slate-700 mx-auto mb-4" />
            <p className="text-slate-400">
              No tienes reservas todavía
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookingHistory.map((booking) => (
              <div
                key={booking.id}
                className="p-6 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all cursor-pointer"
                onClick={() => setCurrentScreen("ticket")}
              >
                <div className="flex items-start gap-4">
                  <img
                    src={booking.movie.posterUrl}
                    alt={`${booking.movie.title} poster`}
                    className="w-20 h-28 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-bold text-lg mb-2">
                      {booking.movie.title}
                    </h4>
                    <div className="space-y-1 text-sm text-slate-400">
                      <p>📍 {booking.cinema}</p>
                      <p>📅 {booking.date}</p>
                      <p>🕐 {booking.time}</p>
                      <p>💺 {booking.seats.join(", ")}</p>
                    </div>
                    <p className="text-cyan-400 font-bold mt-2">
                      ${booking.total.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );

  const ProfileScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white pb-24" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-8 text-center">Perfil</h1>

        {/* Profile Header */}
        <div className="flex items-center gap-4 mb-6 p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
          <div className="relative">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/303fab5b-8ed8-473c-bb47-906a7b4f255d.png"
              alt="Profile picture of Tiffany showing friendly smiling expression with professional lighting"
              className="w-20 h-20 rounded-full ring-2 ring-cyan-400/50"
            />
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg">
              <Edit className="w-4 h-4 text-slate-900" />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">Tiffany</h2>
            <p className="text-slate-400 text-sm">Tiffanyjearsey@gmail.com</p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="w-4 h-4 text-orange-500" />
              <span className="text-orange-500 font-semibold text-sm">
                {loyaltyPoints.toLocaleString()} pts
              </span>
            </div>
          </div>
          <button
            onClick={() => setCurrentScreen("editProfile")}
            className="text-cyan-400 hover:text-cyan-300"
          >
            <Edit className="w-5 h-5" />
          </button>
        </div>

        {/* VIP Banner */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Star className="w-6 h-6 text-white fill-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1">Cine Colombia PRO</h3>
              <p className="text-sm opacity-90 mb-3">
                Disfruta beneficios exclusivos y nuevos estrenos
              </p>
              <Button
                onClick={() => setCurrentScreen("vip")}
                className="bg-white/20 hover:bg-white/30 text-white border-0 py-2 px-4 rounded-full text-sm"
              >
                Actualizar Plan
              </Button>
            </div>
          </div>
        </div>

        {/* Menu Sections */}
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold mb-4">Cuenta</h3>
            <div className="space-y-2">
              <button
                onClick={() => setCurrentScreen("vip")}
                className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all"
              >
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-cyan-400" />
                  <span>Membresía</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
              <button
                onClick={() => setCurrentScreen("bookingHistory")}
                className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all"
              >
                <div className="flex items-center gap-3">
                  <History className="w-5 h-5 text-slate-400" />
                  <span>Historial de Compras</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-slate-400" />
                  <span>Métodos de Pago</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-slate-400" />
                  <span>Cambiar Contraseña</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">General</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-slate-400" />
                  <span>Notificaciones</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-slate-400" />
                  <span>Idioma</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-slate-400" />
                  <span>País</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <Trash2 className="w-5 h-5 text-slate-400" />
                  <span>Limpiar Cache</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Más</h3>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-slate-400" />
                  <span>Legal y Políticas</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-slate-400" />
                  <span>PQR</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 hover:border-cyan-400 rounded-xl transition-all">
                <div className="flex items-center gap-3">
                  <Info className="w-5 h-5 text-slate-400" />
                  <span>Acerca de nosotros</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
            </div>
          </div>

          <Button
            onClick={() => setCurrentScreen("logoutConfirm")}
            className="w-full bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 font-semibold py-6 rounded-full text-lg"
          >
            Log Out
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );

  const VIPScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <button
        onClick={() => setCurrentScreen("profile")}
        className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-center">VIP</h1>
        <div className="inline-block bg-orange-500 text-white px-8 py-2 rounded-full mx-auto mb-8 block w-fit">
          Cliente VIP
        </div>

        <p className="text-center text-xl mb-12">
          The latest movies and series are here
        </p>

        <div className="grid grid-cols-2 gap-4 mb-12">
          <div className="bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-3xl p-6">
            <h3 className="text-center text-xl font-bold mb-2">Suscripción mensual</h3>
            <p className="text-center text-3xl font-bold mb-1">54.000</p>
            <p className="text-center text-sm opacity-90">/Mes</p>
          </div>
          <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-6">
            <h3 className="text-center text-xl font-bold mb-2">Suscripción anual</h3>
            <p className="text-center text-3xl font-bold mb-1">200.000</p>
            <p className="text-center text-sm text-slate-400">/Año</p>
          </div>
        </div>

        <div className="space-y-4 mb-12">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-slate-800/50 rounded flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-xs">HD</span>
            </div>
            <p className="flex-1">Transmisión en alta calidad</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-slate-800/50 rounded flex items-center justify-center flex-shrink-0 mt-1">
              <Download className="w-4 h-4" />
            </div>
            <p className="flex-1">Descargar para ver más tarde</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-slate-800/50 rounded flex items-center justify-center flex-shrink-0 mt-1">
              <Film className="w-4 h-4" />
            </div>
            <p className="flex-1">Transmitir en multiples dispositivos</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-slate-800/50 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              <X className="w-4 h-4" />
            </div>
            <p className="flex-1">Experiencia de visualización sin publicidad</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-slate-800/50 rounded flex items-center justify-center flex-shrink-0 mt-1">
              <span className="text-xs">CC</span>
            </div>
            <p className="flex-1">Texto en diferentes idiomas</p>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-slate-800/50 rounded flex items-center justify-center flex-shrink-0 mt-1">
              <Globe className="w-4 h-4" />
            </div>
            <p className="flex-1">Con la mejor calidad de audio</p>
          </div>
        </div>

        <Button
          onClick={() => setCurrentScreen("payment")}
          className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-6 rounded-full text-lg mb-6 shadow-lg"
        >
          Método de pago
        </Button>

        <p className="text-center text-slate-400">
          ¿Ya estás suscrito?{" "}
          <button className="text-cyan-400 font-semibold hover:underline">Acceso</button>
        </p>
      </div>
    </div>
  );

  const ResetPasswordScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <button
        onClick={() => setCurrentScreen("login")}
        className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-4">Reestablecer contraseña</h1>
        <p className="text-slate-400 mb-12">Recupera la contraseña de tu cuenta</p>

        <div className="space-y-6">
          <div>
            <Label className="text-white mb-2 block">Dirección</Label>
            <Input
              type="email"
              placeholder="Tiffanyjearsey@gmail.com"
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>

          <Button
            onClick={() => setCurrentScreen("createPassword")}
            className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-6 rounded-full text-lg mt-8 shadow-lg"
          >
            Siguiente
          </Button>
        </div>
      </div>
    </div>
  );

  const CreatePasswordScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <button
        onClick={() => setCurrentScreen("resetPassword")}
        className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-4">Crear Nueva Contraseña</h1>
        <p className="text-slate-400 mb-12">Ingresa tu nueva contraseña</p>

        <div className="space-y-6">
          <div>
            <Label className="text-white mb-2 block">Nueva contraseña</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="........................"
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 pr-12"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div>
            <Label className="text-white mb-2 block">Confirmar contraseña</Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="........................"
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 pr-12"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyan-400"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <Button
            onClick={() => setCurrentScreen("login")}
            className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-6 rounded-full text-lg mt-8 shadow-lg"
          >
            Resetear
          </Button>
        </div>
      </div>
    </div>
  );

  const EditProfileScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white p-6 pb-24" style={{ backgroundColor: 'rgb(15, 23, 42)' }}>
      <button
        onClick={() => setCurrentScreen("profile")}
        className="mb-8 p-2 bg-slate-800/50 hover:bg-slate-700 rounded-full transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-8 text-center">Editar Perfil</h1>

        <div className="mb-8 flex justify-center">
          <div className="relative">
            <img
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0e66d878-dfd0-488d-a369-59977859a684.png"
              alt="Profile picture of user Tiffany with warm smile and professional appearance for account settings"
              className="w-32 h-32 rounded-full"
            />
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg">
              <Edit className="w-5 h-5 text-slate-900" />
            </button>
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-xl font-bold mb-1">Tiffany</h2>
          <p className="text-slate-400 text-sm">Tiffanyjearsey@gmail.com</p>
        </div>

        <div className="space-y-6">
          <div>
            <Label className="text-white mb-2 block">Nombre Completo</Label>
            <Input
              placeholder="Tiffany"
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Email</Label>
            <Input
              type="email"
              placeholder="Tiffanyjearsey@gmail.com"
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Contraseña</Label>
            <Input
              type="password"
              placeholder="........................"
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Numero de telefono</Label>
            <Input
              type="tel"
              placeholder="+57 30526548756"
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <Button
            onClick={() => {
              showToast("Perfil actualizado", "success");
              setCurrentScreen("profile");
            }}
            className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-6 rounded-full text-lg mt-8 shadow-lg"
          >
            Guardar Cambios
          </Button>
        </div>
      </div>

      <BottomNav />
    </div>
  );

  const LogoutConfirmScreen = () => (
    <div className="min-h-screen bg-slate-900/95 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="bg-slate-800 rounded-3xl p-8 max-w-sm w-full">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-full flex items-center justify-center">
                <HelpCircle className="w-10 h-10 text-slate-900" />
              </div>
            </div>
            <div className="absolute -top-2 -left-2 w-3 h-3 bg-cyan-400 rounded-full" />
            <div className="absolute top-2 -right-3 w-2 h-2 bg-cyan-400 rounded-full" />
            <div className="absolute -bottom-3 left-6 w-2 h-2 bg-cyan-400 rounded-full" />
            <div className="absolute bottom-2 -right-4 w-3 h-3 bg-cyan-400 rounded-full" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-4 text-center">
          ¿Estás seguro?
        </h2>

        <p className="text-slate-400 text-center mb-8">
          Si cierras sesión puedes volver a ingresar en cualquier momento con tus
          credenciales
        </p>

        <div className="flex gap-4">
          <Button
            onClick={() => setCurrentScreen("login")}
            className="flex-1 bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 font-semibold py-4 rounded-full"
          >
            Cerrar sesión
          </Button>
          <Button
            onClick={() => setCurrentScreen("profile")}
            className="flex-1 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-slate-900 font-semibold py-4 rounded-full"
          >
            Cancelar
          </Button>
        </div>
      </div>
    </div>
  );

  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 px-6 py-4">
      <div className="flex items-center justify-around max-w-md mx-auto">
        <button
          onClick={() => {
            setCurrentScreen("home");
            setActiveTab("home");
          }}
          className={`flex flex-col items-center gap-1 ${
            activeTab === "home" ? "text-cyan-400" : "text-slate-400"
          }`}
        >
          <Home className="w-6 h-6" />
          <span className="text-xs">Inicio</span>
        </button>
        <button
          onClick={() => {
            setCurrentScreen("search");
            setActiveTab("search");
          }}
          className={`flex flex-col items-center gap-1 ${
            activeTab === "search" ? "text-cyan-400" : "text-slate-400"
          }`}
        >
          <Search className="w-6 h-6" />
          <span className="text-xs">Buscar</span>
        </button>
        <button
          onClick={() => setActiveTab("download")}
          className={`flex flex-col items-center gap-1 ${
            activeTab === "download" ? "text-cyan-400" : "text-slate-400"
          }`}
        >
          <Download className="w-6 h-6" />
          <span className="text-xs">Descargas</span>
        </button>
        <button
          onClick={() => {
            setCurrentScreen("profile");
            setActiveTab("profile");
          }}
          className={`flex flex-col items-center gap-1 ${
            activeTab === "profile" ? "text-cyan-400" : "text-slate-400"
          }`}
        >
          <User className="w-6 h-6" />
          <span className="text-xs">Perfil</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900" style={{ backgroundColor: 'rgb(15, 23, 42)', minHeight: '100vh' }}>
      <ToastContainer />
      {currentScreen === "splash" && <SplashScreen />}
      {currentScreen === "register" && <RegisterScreen />}
      {currentScreen === "login" && <LoginScreen />}
      {currentScreen === "home" && <HomeScreen />}
      {currentScreen === "search" && <SearchScreen />}
      {currentScreen === "movieDetail" && <MovieDetailScreen />}
      {currentScreen === "cinemaSelection" && <CinemaSelectionScreen />}
      {currentScreen === "dateTimeSelection" && <DateTimeSelectionScreen />}
      {currentScreen === "seatSelection" && <SeatSelectionScreen />}
      {currentScreen === "snackSelection" && <SnackSelectionScreen />}
      {currentScreen === "payment" && <PaymentScreen />}
      {currentScreen === "paymentSuccess" && <PaymentSuccessScreen />}
      {currentScreen === "confirmation" && <ConfirmationScreen />}
      {currentScreen === "ticket" && <TicketScreen />}
      {currentScreen === "favorites" && <FavoritesScreen />}
      {currentScreen === "bookingHistory" && <BookingHistoryScreen />}
      {currentScreen === "profile" && <ProfileScreen />}
      {currentScreen === "vip" && <VIPScreen />}
      {currentScreen === "resetPassword" && <ResetPasswordScreen />}
      {currentScreen === "createPassword" && <CreatePasswordScreen />}
      {currentScreen === "editProfile" && <EditProfileScreen />}
      {currentScreen === "logoutConfirm" && <LogoutConfirmScreen />}
    </div>
  );
};

export default CineColombia;