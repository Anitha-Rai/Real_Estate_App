import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Messages.css";
import { getAxiosAuthConfig } from "../lib/auth";
import AdminLayout from "../components/AdminLayout";

const API_BASE_URL = "http://localhost:8080";

function Messages() {
  const userId = Number(localStorage.getItem("userId"));
  const role = localStorage.getItem("role");

  const [contacts, setContacts] = useState([]);
  const [chat, setChat] = useState([]);
  const [receiverId, setReceiverId] = useState(null);
  const [text, setText] = useState("");
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [loadingChat, setLoadingChat] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const isAdmin = role === "ADMIN";

  const mergeContacts = (conversations, admins) => {
    const contactMap = new Map();

    admins.forEach((admin) => {
      if (admin.id !== userId) {
        contactMap.set(admin.id, {
          userId: admin.id,
          name: admin.name,
          role: admin.role,
          lastMessage: "",
          lastMessageTime: null,
          unread: false,
        });
      }
    });

    conversations.forEach((conversation) => {
      contactMap.set(conversation.userId, {
        ...contactMap.get(conversation.userId),
        ...conversation,
      });
    });

    return Array.from(contactMap.values()).sort((left, right) => {
      if (left.lastMessageTime && right.lastMessageTime) {
        return new Date(right.lastMessageTime) - new Date(left.lastMessageTime);
      }

      if (left.lastMessageTime) return -1;
      if (right.lastMessageTime) return 1;

      return left.name.localeCompare(right.name);
    });
  };

  const loadContacts = async (preferredReceiverId = null) => {
    if (!userId) {
      setLoadingContacts(false);
      setError("Please log in to open messages.");
      return;
    }

    setLoadingContacts(true);
    setError("");

    try {
      const requests = [
        axios.get(`${API_BASE_URL}/messages/inbox/${userId}`, getAxiosAuthConfig()),
      ];

      if (role !== "ADMIN") {
        requests.push(axios.get(`${API_BASE_URL}/messages/admins`, getAxiosAuthConfig()));
      }

      const [conversationResponse, adminsResponse] = await Promise.all(requests);
      const nextContacts = mergeContacts(
        conversationResponse.data || [],
        adminsResponse?.data || []
      );

      setContacts(nextContacts);

      const nextReceiverId =
        preferredReceiverId ??
        receiverId ??
        nextContacts[0]?.userId ??
        null;

      setReceiverId(nextReceiverId);
    } catch {
      setError("Could not load conversations right now.");
    } finally {
      setLoadingContacts(false);
    }
  };

  const loadChat = async (selectedReceiverId) => {
    if (!userId || !selectedReceiverId) {
      setChat([]);
      return;
    }

    setLoadingChat(true);
    setError("");
    setReceiverId(selectedReceiverId);

    try {
      const response = await axios.get(
        `${API_BASE_URL}/messages/chat?senderId=${userId}&receiverId=${selectedReceiverId}`,
        getAxiosAuthConfig()
      );

      const nextChat = response.data || [];
      setChat(nextChat);

      if (isAdmin && nextChat.some((message) => message.receiver?.id === userId && !message.read)) {
        try {
          await axios.put(
            `${API_BASE_URL}/messages/read/chat?readerId=${userId}&otherUserId=${selectedReceiverId}`,
            {},
            getAxiosAuthConfig()
          );

          setChat((currentChat) =>
            currentChat.map((message) =>
              message.receiver?.id === userId
                ? { ...message, read: true }
                : message
            )
          );
        } catch (readError) {
          console.error("Could not mark chat as read", readError);
        }
      }
    } catch {
      setError("Could not load this chat.");
      setChat([]);
    } finally {
      setLoadingChat(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, [userId, role]);

  useEffect(() => {
    if (receiverId) {
      loadChat(receiverId);
    }
  }, [receiverId]);

  const sendMessage = async () => {
    if (!text.trim() || !receiverId || !userId) {
      return;
    }

    setSending(true);
    setError("");

    try {
      await axios.post(
        `${API_BASE_URL}/messages/send`,
        {
          senderId: userId,
          receiverId,
          content: text.trim(),
        },
        getAxiosAuthConfig()
      );

      setText("");
      await loadContacts(receiverId);
      await loadChat(receiverId);
    } catch {
      setError("Message could not be sent.");
    } finally {
      setSending(false);
    }
  };

  const selectedContact = contacts.find((contact) => contact.userId === receiverId) || null;

  const selectedContactLabel = selectedContact
    ? isAdmin
      ? `${selectedContact.name} (User ID: ${selectedContact.userId})`
      : selectedContact.name
    : "Chat";

  const formatTime = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const content = (
    <div className="msg-page">
      <aside className="msg-sidebar">
        <div className="msg-sidebar-header">
          <h2>{isAdmin ? "User Messages" : "Admin Support"}</h2>
          <p>
            {isAdmin
              ? "Each conversation is stored under the user who sent it."
              : "You can message an admin here anytime."}
          </p>
        </div>

        <div className="msg-contact-list">
          {loadingContacts && <p className="msg-empty">Loading conversations...</p>}

          {!loadingContacts && contacts.length === 0 && (
            <p className="msg-empty">
              {role === "ADMIN"
                ? "No user conversations yet."
                : "No admins available right now."}
            </p>
          )}

          {contacts.map((contact) => (
            <button
              key={contact.userId}
              type="button"
              className={`chat-user ${receiverId === contact.userId ? "active" : ""}`}
              onClick={() => setReceiverId(contact.userId)}
            >
              <div className="chat-user-top">
                <span>{contact.name}</span>
                <small>{isAdmin ? `User ID: ${contact.userId}` : contact.role}</small>
              </div>
              <div className="chat-user-bottom">
                <p>{contact.lastMessage || "Start a conversation"}</p>
                {contact.lastMessageTime && <time>{formatTime(contact.lastMessageTime)}</time>}
              </div>
            </button>
          ))}
        </div>
      </aside>

      <section className="msg-main">
        <div className="msg-main-header">
          <div>
            <h2>{selectedContactLabel}</h2>
            <p>
              {selectedContact
                ? isAdmin
                  ? "Reply to this user from the admin inbox."
                  : `Talking to ${selectedContact.role.toLowerCase()}`
                : "Select a conversation from the inbox."}
            </p>
          </div>
        </div>

        {error && <div className="msg-error">{error}</div>}

        <div className="chat-box">
          {!receiverId && <p className="msg-empty">Choose a contact to open the chat.</p>}
          {receiverId && loadingChat && <p className="msg-empty">Loading messages...</p>}
          {receiverId && !loadingChat && chat.length === 0 && (
            <p className="msg-empty">No messages yet. Send the first one.</p>
          )}

          {chat.map((message) => {
            const mine = message.sender?.id === userId;
            const otherParty = mine ? message.receiver : message.sender;

            return (
              <div key={message.id} className={`chat-row ${mine ? "mine-row" : "other-row"}`}>
                <div className={mine ? "mine" : "other"}>
                  <strong className="chat-message-author">
                    {mine ? "You" : `${otherParty?.name || "User"}${isAdmin && otherParty?.id ? ` (#${otherParty.id})` : ""}`}
                  </strong>
                  <p>{message.content}</p>
                  <span>{formatTime(message.timestamp)}</span>
                </div>
              </div>
            );
          })}
        </div>

        {receiverId && (
          <div className="send-box">
            <input
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder={
                isAdmin ? "Reply to this user..." : "Write your message to admin..."
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
            />

            <button type="button" onClick={sendMessage} disabled={sending}>
              {sending ? "Sending..." : "Send"}
            </button>
          </div>
        )}
      </section>
    </div>
  );

  return role === "ADMIN" ? <AdminLayout>{content}</AdminLayout> : content;
}

export default Messages;
