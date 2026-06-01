import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '../../context/AppContext';
import CustomSelect from '../../components/CustomSelect';
import { useDebounce } from '../../hooks/useDebounce';
import { 
  HiOutlineUser, 
  HiOutlineMail, 
  HiOutlinePhone, 
  HiOutlineCalendar, 
  HiOutlineCash,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineEye,
  HiOutlineX
} from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';

export default function AdminBookings() {
  const {
    bookings,
    bookingLoading,
    bookingPagination,
    bookingSummary,
    fetchBookings
  } = useAppContext();

  const [bookingSearch, setBookingSearch] = useState('');
  const debouncedSearch = useDebounce(bookingSearch, 500);
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeBooking, setActiveBooking] = useState(null); // Selected booking for detail popup
  const bookingsPerPage = 8;

  const yearOptions = [
    { value: '', label: 'All Years' },
    { value: '2024', label: '2024' },
    { value: '2025', label: '2025' },
    { value: '2026', label: '2026' },
    { value: '2027', label: '2027' },
    { value: '2028', label: '2028' },
  ];

  const monthOptions = [
    { value: '', label: 'All Months' },
    { value: '1', label: 'January' },
    { value: '2', label: 'February' },
    { value: '3', label: 'March' },
    { value: '4', label: 'April' },
    { value: '5', label: 'May' },
    { value: '6', label: 'June' },
    { value: '7', label: 'July' },
    { value: '8', label: 'August' },
    { value: '9', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
  ];

  // Fetch bookings when parameters change
  useEffect(() => {
    fetchBookings({ 
      page: currentPage, 
      limit: bookingsPerPage, 
      search: debouncedSearch,
      year: selectedYear,
      month: selectedMonth
    });
  }, [currentPage, debouncedSearch, selectedYear, selectedMonth]);

  // Reset page to 1 when filters change to prevent pagination overflow
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedYear, selectedMonth]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= bookingPagination.totalPages) {
      setCurrentPage(newPage);
    }
  };

  // Dynamic statistics calculated from filtered dataset summary
  const totalRevenue = bookingSummary?.totalRevenue || 0;
  const totalGuestsCount = bookingSummary?.totalGuests || 0;
  const totalBookingsCount = bookingSummary?.totalBookings || 0;

  const skeletonRows = Array.from({ length: bookingsPerPage }, (_, index) => index);

  return (
    <div className="space-y-8 select-none">
      
      {/* Brand Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <span className="text-accent font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
            Retreat Ledger
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
            Bookings Registry
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <input
            type="text"
            placeholder="Search client, email or packages..."
            value={bookingSearch}
            onChange={(e) => {
              setBookingSearch(e.target.value);
            }}
            className="bg-white border border-charcoal/10 rounded-xl px-4 py-2.5 text-xs text-charcoal placeholder-charcoal/30 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all shadow-2xs w-56 font-medium"
          />

          <CustomSelect
            value={selectedYear}
            onChange={setSelectedYear}
            options={yearOptions}
            placeholder="Select Year"
            className="w-32 text-charcoal text-xs font-semibold"
          />

          <CustomSelect
            value={selectedMonth}
            onChange={setSelectedMonth}
            options={monthOptions}
            placeholder="Select Month"
            className="w-40 text-charcoal text-xs font-semibold"
          />
        </div>
      </div>

      {/* --- STATISTICS KPI GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Total Bookings Card */}
        <div className="bg-white border border-charcoal/5 rounded-3xl p-6 shadow-xs flex items-center gap-4 transition-all hover:shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-accent/15 flex items-center justify-center text-accent text-xl">
            <HiOutlineCalendar />
          </div>
          <div>
            <span className="block text-[8px] font-bold uppercase tracking-wider text-charcoal-light/65">Total Secured Bookings</span>
            <span className="block text-2xl font-bold text-charcoal leading-none mt-1">
              {totalBookingsCount}
            </span>
          </div>
        </div>

        {/* Total Guests Seeker Card */}
        <div className="bg-white border border-charcoal/5 rounded-3xl p-6 shadow-xs flex items-center gap-4 transition-all hover:shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center text-primary text-xl">
            <HiOutlineUser />
          </div>
          <div>
            <span className="block text-[8px] font-bold uppercase tracking-wider text-charcoal-light/65">Total Persons Accommodated</span>
            <span className="block text-2xl font-bold text-charcoal leading-none mt-1">
              {totalGuestsCount} Guests
            </span>
          </div>
        </div>

        {/* Dynamic Total Income Revenue */}
        <div className="bg-white border border-charcoal/5 rounded-3xl p-6 shadow-xs flex items-center gap-4 transition-all hover:shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 flex items-center justify-center text-emerald-600 text-xl">
            <HiOutlineCash />
          </div>
          <div>
            <span className="block text-[8px] font-bold uppercase tracking-wider text-charcoal-light/65">Realized Tour Earnings</span>
            <span className="block text-2xl font-bold text-emerald-600 leading-none mt-1">
              ₹{totalRevenue.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* --- TABLE LAYOUT --- */}
      {bookingLoading ? (
        <div className="bg-white border border-charcoal/5 rounded-3xl overflow-hidden shadow-sm">
          {skeletonRows.map((row) => (
            <div key={row} className="grid grid-cols-6 gap-4 px-6 py-5 border-b border-charcoal/5 animate-pulse items-center">
              <div className="h-4 bg-slate-100 rounded col-span-1" />
              <div className="h-4 bg-slate-100 rounded col-span-2" />
              <div className="h-4 bg-slate-100 rounded col-span-1" />
              <div className="h-4 bg-slate-100 rounded col-span-1" />
              <div className="h-4 bg-slate-100 rounded col-span-1" />
            </div>
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="bg-white border border-charcoal/5 rounded-3xl p-16 text-center shadow-xs">
          <GiLotus className="text-accent text-4xl mx-auto mb-4 animate-breathe" />
          <p className="text-charcoal-light/50 text-sm italic font-medium">No bookings have been secured matching your parameters.</p>
        </div>
      ) : (
        <div className="bg-white border border-charcoal/5 rounded-3xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-cream/45 border-b border-charcoal/5 text-charcoal-light/75 uppercase tracking-wider font-bold">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Package</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Persons</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/5">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-cream/20 transition-colors">
                    {/* Simplified Name Cell */}
                    <td className="px-6 py-4 font-bold text-charcoal uppercase tracking-wider">
                      {booking.name}
                    </td>
                    
                    {/* Selected Package Cell */}
                    <td className="px-6 py-4 font-semibold text-charcoal uppercase tracking-wide">
                      {booking.packageTitle}
                    </td>
                    
                    {/* Date Cell */}
                    <td className="px-6 py-4 text-charcoal-light font-medium">
                      {new Date(booking.bookingDate).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    
                    {/* Persons Cell */}
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-wider shadow-2xs">
                        {booking.guests} {booking.guests === 1 ? 'Person' : 'Persons'}
                      </span>
                    </td>
                    
                    {/* Price Cell */}
                    <td className="px-6 py-4 font-bold text-accent text-sm">
                      ₹{booking.totalAmount.toLocaleString()}
                    </td>
                    
                    {/* Actions Column (View details button) */}
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setActiveBooking(booking)}
                        className="inline-flex items-center gap-1.5 bg-accent hover:bg-accent-dark text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
                      >
                        <HiOutlineEye className="text-xs" /> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* --- SERVER SIDE PAGINATION CONTROLS --- */}
      {!bookingLoading && bookingPagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-charcoal/5 pt-6">
          <span className="text-xs text-charcoal-light/70 font-semibold uppercase tracking-wider">
            Showing Page {bookingPagination.page} of {bookingPagination.totalPages}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="bg-white border border-charcoal/10 hover:border-charcoal/20 text-charcoal p-2.5 rounded-xl transition-all cursor-pointer shadow-2xs disabled:opacity-40"
            >
              <HiOutlineChevronLeft className="text-sm" />
            </button>
            {Array.from({ length: bookingPagination.totalPages }, (_, index) => (
              <button
                key={index + 1}
                onClick={() => handlePageChange(index + 1)}
                className={`w-9 h-9 rounded-xl text-xs font-bold border flex items-center justify-center transition-all cursor-pointer shadow-2xs ${
                  currentPage === index + 1
                    ? 'bg-accent border-accent text-white'
                    : 'bg-white border-charcoal/10 hover:border-charcoal/20 text-charcoal'
                }`}
              >
                {index + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === bookingPagination.totalPages}
              className="bg-white border border-charcoal/10 hover:border-charcoal/20 text-charcoal p-2.5 rounded-xl transition-all cursor-pointer shadow-2xs disabled:opacity-40"
            >
              <HiOutlineChevronRight className="text-sm" />
            </button>
          </div>
        </div>
      )}

      {/* --- PREMIUM DETAIL POPUP MODAL (GLOWING GLASSMORPHIC DIALOG) --- */}
      <AnimatePresence>
        {activeBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Glass Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveBooking(null)}
              className="absolute inset-0 bg-charcoal/40 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', stiffness: 100, damping: 20 }}
              className="bg-[#FAF9F6] border border-accent/20 rounded-[2rem] shadow-[0_30px_70px_rgba(212,118,78,0.15)] max-w-lg w-full overflow-hidden relative z-10 p-8 space-y-6 text-left"
            >
              {/* Top-Right Close Button */}
              <button
                onClick={() => setActiveBooking(null)}
                className="absolute top-6 right-6 text-charcoal/40 hover:text-charcoal p-1.5 rounded-full hover:bg-charcoal/5 transition-all cursor-pointer"
              >
                <HiOutlineX className="text-lg" />
              </button>

              {/* Header */}
              <div className="space-y-1">
                <span className="text-accent font-bold uppercase tracking-[0.2em] text-[9px] block">
                  Tour Booking Details
                </span>
                <h3 className="font-heading text-2xl font-extrabold text-charcoal tracking-tight truncate max-w-[85%] uppercase">
                  {activeBooking.name}
                </h3>
                <div className="w-12 h-[2px] bg-accent" />
              </div>

              {/* Information Grid */}
              <div className="space-y-5">
                
                {/* 1. Client Card Details */}
                <div className="bg-white border border-charcoal/5 rounded-2xl p-5 space-y-3.5 shadow-2xs">
                  <span className="block text-[8px] font-bold uppercase tracking-widest text-charcoal/40 font-alt leading-none">Client Contacts</span>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0">
                      <HiOutlineMail className="text-sm" />
                    </div>
                    <span className="text-xs text-charcoal font-semibold break-all">{activeBooking.email}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <HiOutlinePhone className="text-sm" />
                    </div>
                    <span className="text-xs text-charcoal font-semibold">{activeBooking.phone}</span>
                  </div>
                </div>

                {/* 2. Journey Plan Details */}
                <div className="bg-white border border-charcoal/5 rounded-2xl p-5 space-y-3.5 shadow-2xs">
                  <span className="block text-[8px] font-bold uppercase tracking-widest text-charcoal/40 font-alt leading-none">Selected Retreat Plan</span>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[8px] uppercase tracking-wider text-charcoal-light/50 font-bold">Package Plan</span>
                      <span className="block text-xs font-bold text-charcoal uppercase mt-1 leading-snug">{activeBooking.packageTitle}</span>
                    </div>

                    <div>
                      <span className="block text-[8px] uppercase tracking-wider text-charcoal-light/50 font-bold">Guests Count</span>
                      <span className="block text-xs font-bold text-charcoal mt-1">
                        {activeBooking.guests} {activeBooking.guests === 1 ? 'Guest' : 'Guests'}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[8px] uppercase tracking-wider text-charcoal-light/50 font-bold">Journey Date</span>
                      <span className="block text-xs font-bold text-charcoal mt-1">
                        {new Date(activeBooking.bookingDate).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>

                    <div>
                      <span className="block text-[8px] uppercase tracking-wider text-charcoal-light/50 font-bold">Booked On</span>
                      <span className="block text-xs font-bold text-charcoal mt-1">
                        {new Date(activeBooking.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 3. Transaction Summary */}
                <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-5 flex items-center justify-between shadow-2xs">
                  <div>
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-emerald-650 font-alt leading-none">Realized Ledger Price</span>
                    <span className="block text-xs text-charcoal-light/60 mt-1 font-semibold leading-none">
                      ₹{activeBooking.pricePerPerson.toLocaleString()} / guest
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] font-bold uppercase tracking-widest text-emerald-650 font-alt leading-none">Secured Amount</span>
                    <span className="block text-2xl font-extrabold text-emerald-600 leading-none mt-1">
                      ₹{activeBooking.totalAmount.toLocaleString()}
                    </span>
                  </div>
                </div>

              </div>

              {/* Close Button CTA */}
              <button
                onClick={() => setActiveBooking(null)}
                className="w-full bg-accent hover:bg-accent-dark text-white text-xs font-bold uppercase tracking-[0.2em] py-3.5 rounded-2xl transition-all cursor-pointer shadow-md shadow-accent/10 active:scale-98"
              >
                Close Booking Details
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
