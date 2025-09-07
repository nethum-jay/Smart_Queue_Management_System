import React, { useEffect, useMemo, useState } from "react";
import api, { contactApi } from "../services/api";
import {
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  User,
  MessageCircle,
  Search,
  RefreshCw,
} from "lucide-react";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  category: string;
  message: string;
  submitted_at: string;
  is_resolved: boolean;
}

type Filter = "all" | "resolved" | "pending";

const AdminMessagesPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [messages, setMessages] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchMessages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const data = await contactApi.getAll(); // expects full list
      setMessages(data || []);
    } catch (error: any) {
      console.error("Error fetching messages:", error);
      toast.error(t("messages.loadFailed"));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleResolveToggle = async (messageId: number, currentStatus: boolean) => {
    try {
      await api.patch(`/contact/toggle/${messageId}/`);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === messageId ? { ...msg, is_resolved: !currentStatus } : msg
        )
      );
      toast.success(
        !currentStatus ? t("messages.markedResolved") : t("messages.markedPending")
      );
    } catch (error: any) {
      toast.error(t("messages.updateFailed"));
    }
  };

  const normalizedCategoryClass = (category: string) => {
    const key = (category || "other").toLowerCase().trim();
    const map: Record<string, string> = {
      general: "bg-blue-100 text-blue-800",
      technical: "bg-purple-100 text-purple-800",
      feedback: "bg-green-100 text-green-800",
      billing: "bg-amber-100 text-amber-800",
      sales: "bg-cyan-100 text-cyan-800",
      other: "bg-gray-100 text-gray-800",
    };
    return map[key] || map.other;
  };

  const filteredMessages = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return messages.filter((m) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "resolved" && m.is_resolved) ||
        (filter === "pending" && !m.is_resolved);

      const matchesSearch =
        !term ||
        m.name.toLowerCase().includes(term) ||
        m.email.toLowerCase().includes(term) ||
        m.subject.toLowerCase().includes(term) ||
        m.message.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }, [messages, filter, searchTerm]);

  const fmtDate = (iso: string) => {
    const locale = i18n.language || (typeof navigator !== "undefined" ? navigator.language : "en-US");
    const d = new Date(iso);
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4" />
          <p className="text-gray-600">{t("common.loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-primary-100 p-3 rounded-xl">
                <MessageCircle className="h-8 w-8 text-primary-600" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 font-serif">
                  {t("messages.title")}
                </h1>
                <p className="text-gray-600 mt-1">
                  {t("messages.subtitle")}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setRefreshing(true);
                fetchMessages();
              }}
              disabled={refreshing}
              className="bg-white border border-gray-300 rounded-lg px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors flex items-center disabled:opacity-60"
              aria-label={t("messages.refresh")}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
              {refreshing ? t("common.loading") : t("messages.refresh")}
            </button>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("messages.searchLabel")}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                  type="text"
                  placeholder={t("messages.searchPlaceholder") || ""}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                  aria-label={t("messages.searchAria") || ""}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t("messages.filterLabel")}
              </label>
              <div className="flex space-x-2">
                <button
                  onClick={() => setFilter("all")}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === "all"
                      ? "bg-primary-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {t("messages.filterAll")}
                </button>
                <button
                  onClick={() => setFilter("pending")}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === "pending"
                      ? "bg-red-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {t("messages.filterPending")}
                </button>
                <button
                  onClick={() => setFilter("resolved")}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    filter === "resolved"
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {t("messages.filterResolved")}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Messages Grid */}
        {filteredMessages.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-gray-100">
            <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" aria-hidden="true" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {t("messages.emptyTitle")}
            </h3>
            <p className="text-gray-600">
              {searchTerm ? t("messages.emptySearch") : t("messages.emptyDefault")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMessages.map((message) => (
              <div
                key={message.id}
                className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-shadow"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 pr-3">
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">
                      {message.subject}
                    </h3>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${normalizedCategoryClass(
                        message.category
                      )}`}
                    >
                      {message.category || t("messages.category.other")}
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      handleResolveToggle(message.id, message.is_resolved)
                    }
                    className={`p-2 rounded-lg transition-colors ${
                      message.is_resolved
                        ? "bg-green-100 text-green-600 hover:bg-green-200"
                        : "bg-red-100 text-red-600 hover:bg-red-200"
                    }`}
                    aria-label={
                      message.is_resolved
                        ? t("messages.markPending")
                        : t("messages.markResolved")
                    }
                    title={
                      message.is_resolved
                        ? t("messages.markPending") || ""
                        : t("messages.markResolved") || ""
                    }
                  >
                    {message.is_resolved ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <XCircle className="h-5 w-5" />
                    )}
                  </button>
                </div>

                {/* Message Preview */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {message.message}
                </p>

                {/* Sender Info */}
                <div className="space-y-2 text-sm text-gray-600 mb-2">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-2" aria-hidden="true" />
                    <span className="font-medium">{message.name}</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2" aria-hidden="true" />
                    <span>{message.email}</span>
                  </div>
                  {message.phone && (
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" aria-hidden="true" />
                      <span>{message.phone}</span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" aria-hidden="true" />
                    <span>{fmtDate(message.submitted_at)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Statistics */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mt-8 border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">
            {t("messages.statsTitle")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {messages.length}
              </div>
              <div className="text-sm text-blue-800">{t("messages.statsTotal")}</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                {messages.filter((m) => !m.is_resolved).length}
              </div>
              <div className="text-sm text-red-800">{t("messages.statsPending")}</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {messages.filter((m) => m.is_resolved).length}
              </div>
              <div className="text-sm text-green-800">{t("messages.statsResolved")}</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {new Set(messages.map((m) => m.email)).size}
              </div>
              <div className="text-sm text-purple-800">{t("messages.statsUnique")}</div>
            </div>
          </div>
        </div>
      </div>

      {/* regular <style>, not `jsx` */}
      <style>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default AdminMessagesPage;
