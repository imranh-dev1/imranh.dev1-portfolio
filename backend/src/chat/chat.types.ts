export type ChatRole = "user" | "assistant";

export type ChatMode = "ai" | "database";

export type ChatLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ChatMsg = {
  role: ChatRole;
  content: string;
  at: string;
  links?: ChatLink[];
  mode?: ChatMode;
  notice?: string;
  error?: boolean;
};

export type ChatSendResult = {
  reply: string;
  messages: ChatMsg[];
  mode: ChatMode;
  links: ChatLink[];
  notice?: string;
};
