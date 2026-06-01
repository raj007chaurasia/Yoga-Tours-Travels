import { useEffect, useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import { 
  HiOutlineTrash, 
  HiOutlineMail,
  HiOutlineChevronLeft,
  HiOutlineChevronRight
} from 'react-icons/hi';
import { GiLotus } from 'react-icons/gi';

export default function AdminMessages() {
  const {
    messages,
    deleteContactMessage,
    fetchMessages,
    enquiryLoading,
    enquiryPagination
  } = useAppContext();

  const [currentPage, setCurrentPage] = useState(1);
  const messagesPerPage = 6;

  useEffect(() => {
    fetchMessages({ page: currentPage, limit: messagesPerPage });
  }, [currentPage]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= enquiryPagination.totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this client inquiry?")) {
      try {
        await deleteContactMessage(id);
        // If current page's messages becomes empty and we are not on page 1, go back one page
        if (messages.length === 1 && currentPage > 1) {
          setCurrentPage(prev => prev - 1);
        } else {
          // Re-fetch current page to align data
          fetchMessages({ page: currentPage, limit: messagesPerPage });
        }
      } catch (err) {
        alert(err.message || "Failed to delete message");
      }
    }
  };

  const skeletonRows = Array.from({ length: 3 }, (_, index) => index);

  return (
    <div className="space-y-8">
      <div>
        <span className="text-accent font-alt font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs block mb-1">
          Client Inbox
        </span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-charcoal">
          Contact Form Messages
        </h1>
      </div>

      {/* Listing */}
      {enquiryLoading ? (
        <div className="space-y-6">
          {skeletonRows.map((row) => (
            <div key={row} className="bg-white border border-charcoal/5 rounded-3xl p-6 sm:p-8 flex flex-col gap-4 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-4 bg-slate-100 rounded w-1/4" />
                  <div className="h-3 bg-slate-100 rounded w-1/3" />
                </div>
              </div>
              <div className="h-16 bg-slate-50 rounded-2xl" />
            </div>
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="bg-white border border-charcoal/5 rounded-3xl p-16 text-center shadow-xs">
          <GiLotus className="text-accent text-4xl mx-auto mb-4 animate-breathe" />
          <p className="text-charcoal-light/50 text-sm italic font-medium">No messages received yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className="bg-white border border-charcoal/5 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-start justify-between gap-6 transition-all hover:border-charcoal/20 shadow-sm w-full min-w-0 overflow-hidden">
              <div className="space-y-4 flex-1 min-w-0">
                <div className="flex items-center gap-3">
                  {/* Fake Avatar */}
                  <div className="w-10 h-10 rounded-xl bg-cream text-charcoal font-bold text-sm flex items-center justify-center border border-charcoal/10 shrink-0">
                    {msg.name ? msg.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : '?'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-charcoal text-base leading-snug uppercase tracking-wide truncate">{msg.name}</h4>
                    <span className="text-charcoal-light/75 text-xs tracking-wider font-alt break-all block">{msg.email} | {msg.phone}</span>
                  </div>
                </div>
                
                <div className="bg-cream/45 border border-charcoal/5 rounded-2xl p-5 text-charcoal-light text-xs sm:text-sm leading-relaxed font-light italic wrap-break-word overflow-hidden max-w-full">
                  "{msg.message}"
                </div>
              </div>

              <div className="flex flex-row sm:flex-col justify-between items-end self-stretch sm:self-auto shrink-0 gap-4">
                <span className="text-charcoal-light/60 text-[10px] font-bold uppercase font-alt">
                  {new Date(msg.date).toLocaleString(undefined, { 
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>

                <button
                  onClick={() => handleDelete(msg.id)}
                  className="bg-red-50 border border-red-200 hover:bg-red-100 text-red-650 hover:text-red-700 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
                >
                  <HiOutlineTrash /> Delete Inquiry
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- SERVER SIDE PAGINATION CONTROLS --- */}
      {!enquiryLoading && enquiryPagination.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-charcoal/5 pt-6">
          <span className="text-xs text-charcoal-light/70 font-semibold uppercase tracking-wider">
            Showing Page {enquiryPagination.page} of {enquiryPagination.totalPages}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="bg-white border border-charcoal/10 hover:border-charcoal/20 text-charcoal p-2.5 rounded-xl transition-all cursor-pointer shadow-2xs disabled:opacity-40"
            >
              <HiOutlineChevronLeft className="text-sm" />
            </button>
            {Array.from({ length: enquiryPagination.totalPages }, (_, index) => (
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
              disabled={currentPage === enquiryPagination.totalPages}
              className="bg-white border border-charcoal/10 hover:border-charcoal/20 text-charcoal p-2.5 rounded-xl transition-all cursor-pointer shadow-2xs disabled:opacity-40"
            >
              <HiOutlineChevronRight className="text-sm" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
