const { useState, useEffect, useRef, useCallback } = React;

// ========== 图标 ==========
const IconMenu = () => React.createElement('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" },
    React.createElement('line', { x1: "4", y1: "7", x2: "20", y2: "7" }),
    React.createElement('line', { x1: "4", y1: "12", x2: "20", y2: "12" }),
    React.createElement('line', { x1: "4", y1: "17", x2: "20", y2: "17" })
);
const IconSend = () => React.createElement('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
    React.createElement('line', { x1: "22", y1: "2", x2: "11", y2: "13" }),
    React.createElement('polygon', { points: "22 2 15 22 11 13 2 9" })
);
const IconPlus = () => React.createElement('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" },
    React.createElement('line', { x1: "12", y1: "5", x2: "12", y2: "19" }),
    React.createElement('line', { x1: "5", y1: "12", x2: "19", y2: "12" })
);
const IconChevronDown = ({ rotated }) => React.createElement('svg', {
    width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round",
    style: { transition: 'transform 0.3s ease', transform: rotated ? 'rotate(180deg)' : 'rotate(0deg)' }
}, React.createElement('polyline', { points: "6 9 12 15 18 9" }));
const IconSparkle = () => React.createElement('svg', { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "#D7A86E", strokeWidth: "1.5" },
    React.createElement('path', { d: "M12 2l1.5 4.5L18 8l-4.5 1.5L12 14l-1.5-4.5L6 8l4.5-1.5z" })
);
const IconWand = () => React.createElement('svg', { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5" },
    React.createElement('path', { d: "M21 2l-9.5 9.5L8 8l-6 6 3.5 3.5L9 16l9.5-9.5L21 2z" })
);
const IconMessage = () => React.createElement('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" },
    React.createElement('path', { d: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" })
);
const IconExplore = () => React.createElement('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" },
    React.createElement('polygon', { points: "12 2 2 7 12 12 22 7 12 2" }),
    React.createElement('polyline', { points: "2 17 12 22 22 17" }),
    React.createElement('polyline', { points: "2 12 12 17 22 12" })
);
const IconMarket = () => React.createElement('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" },
    React.createElement('path', { d: "M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" }),
    React.createElement('line', { x1: "3", y1: "6", x2: "21", y2: "6" }),
    React.createElement('path', { d: "M16 10a4 4 0 01-8 0" })
);
const IconClose = () => React.createElement('svg', { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" },
    React.createElement('line', { x1: "18", y1: "6", x2: "6", y2: "18" }),
    React.createElement('line', { x1: "6", y1: "6", x2: "18", y2: "18" })
);
const IconHeart = ({ filled }) => React.createElement('svg', { width: "24", height: "24", viewBox: "0 0 24 24", fill: filled ? "#ef4444" : "none", stroke: "currentColor", strokeWidth: "1.5" },
    React.createElement('path', { d: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" })
);
const IconComment = () => React.createElement('svg', { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" },
    React.createElement('path', { d: "M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" })
);
const IconShare = () => React.createElement('svg', { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" },
    React.createElement('circle', { cx: "18", cy: "5", r: "3" }),
    React.createElement('circle', { cx: "6", cy: "12", r: "3" }),
    React.createElement('circle', { cx: "18", cy: "19", r: "3" }),
    React.createElement('line', { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
    React.createElement('line', { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
);

// ========== 聊天气泡 ==========
function ChatBubble({ message, isLatest }) {
    const isUser = message.role === 'user';
    const [showThinking, setShowThinking] = useState(false);

    return React.createElement('div', {
        className: `flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 msg-enter`,
        style: { animationDelay: isLatest ? '0s' : '0s' }
    },
        React.createElement('div', { className: `max-w-[85%] ${isUser ? 'items-end' : 'items-start'} flex flex-col` },
            !isUser && React.createElement('div', { className: "flex items-center gap-1.5 mb-1.5 ml-1" },
                React.createElement('div', { className: "w-5 h-5 rounded-full bg-gradient-to-br from-[#D7A86E] to-[#8B5A2B] flex items-center justify-center" },
                    React.createElement(IconSparkle)
                ),
                React.createElement('span', { className: "text-[10px] text-white/40 font-light tracking-wider" }, "文脉搜")
            ),
            React.createElement('div', {
                className: `relative px-5 py-3.5 rounded-3xl ${isUser ? 'rounded-tr-lg' : 'rounded-tl-lg'}`,
                style: {
                    background: isUser ? 'rgba(215,168,110,0.18)' : 'rgba(255,255,255,0.06)',
                    backdropFilter: 'blur(20px) saturate(150%)',
                    WebkitBackdropFilter: 'blur(20px) saturate(150%)',
                    border: `1px solid ${isUser ? 'rgba(215,168,110,0.2)' : 'rgba(255,255,255,0.1)'}`,
                    boxShadow: isUser
                        ? '0 4px 24px rgba(215,168,110,0.1), inset 0 1px 0 rgba(255,255,255,0.08)'
                        : '0 4px 24px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)',
                }
            },
                React.createElement('p', {
                    className: "text-[15px] leading-relaxed font-light whitespace-pre-wrap",
                    style: { color: 'rgba(255,255,255,0.92)' }
                }, message.content)
            ),
            !isUser && message.thinking && message.thinking.length > 0 &&
                React.createElement('div', { className: "mt-2 ml-1" },
                    React.createElement('button', {
                        onClick: () => setShowThinking(!showThinking),
                        className: "flex items-center gap-1.5 text-[11px] text-white/35 hover:text-[#D7A86E] transition-all duration-300 group"
                    },
                        React.createElement(IconChevronDown, { rotated: showThinking }),
                        React.createElement('span', { className: "group-hover:tracking-wider transition-all duration-300" }, "思考过程"),
                        React.createElement('span', { className: "w-1.5 h-1.5 rounded-full bg-[#D7A86E]/60" })
                    ),
                    React.createElement('div', { className: `thinking-expand ${showThinking ? 'open' : ''}` },
                        React.createElement('div', { className: "mt-2 space-y-2" },
                            message.thinking.map((step, i) =>
                                React.createElement('div', {
                                    key: i,
                                    className: "liquid-glass rounded-2xl p-3",
                                    style: { background: 'rgba(215,168,110,0.05)', border: '1px solid rgba(215,168,110,0.1)' }
                                },
                                    React.createElement('div', { className: "flex items-center gap-2 mb-1.5" },
                                        React.createElement(IconWand),
                                        React.createElement('span', { className: "text-[11px] font-medium text-[#D7A86E]/80" }, step.tool)
                                    ),
                                    React.createElement('div', { className: "text-[10px] text-white/30 mb-1 font-mono truncate" }, step.input),
                                    React.createElement('div', { className: "text-[11px] text-white/50 leading-relaxed line-clamp-3" }, step.result)
                                )
                            )
                        )
                    )
                ),
            React.createElement('span', { className: "text-[9px] text-white/20 mt-1.5 font-light tracking-wide" }, message.time || '')
        )
    );
}

function TypingIndicator() {
    return React.createElement('div', { className: "flex justify-start mb-4" },
        React.createElement('div', { className: "flex items-center gap-1.5 mb-1.5" },
            React.createElement('div', { className: "w-5 h-5 rounded-full bg-gradient-to-br from-[#D7A86E] to-[#8B5A2B] flex items-center justify-center" },
                React.createElement(IconSparkle)
            ),
            React.createElement('span', { className: "text-[10px] text-white/40 font-light tracking-wider" }, "文脉搜")
        ),
        React.createElement('div', {
            className: "px-5 py-4 rounded-3xl rounded-tl-lg",
            style: {
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.1)',
            }
        },
            React.createElement('div', { className: "flex gap-1.5" },
                React.createElement('div', { className: "w-2 h-2 rounded-full bg-white/40 typing-dot" }),
                React.createElement('div', { className: "w-2 h-2 rounded-full bg-white/40 typing-dot" }),
                React.createElement('div', { className: "w-2 h-2 rounded-full bg-white/40 typing-dot" })
            )
        )
    );
}

function InputBar({ onSend, disabled }) {
    const [text, setText] = useState('');
    const inputRef = useRef(null);

    const handleSend = useCallback(() => {
        if (!text.trim() || disabled) return;
        onSend(text.trim());
        setText('');
        inputRef.current?.focus();
    }, [text, disabled, onSend]);

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const isActive = text.trim() && !disabled;

    return React.createElement('div', { className: "relative z-20 px-4 pb-2 pt-2" },
        React.createElement('div', {
            className: "liquid-glass-strong rounded-full px-2 py-2 flex items-center gap-2",
            style: { backdropFilter: 'blur(60px) saturate(200%)' }
        },
            React.createElement('button', { className: "w-9 h-9 rounded-full flex items-center justify-center text-white/50 hover:text-white/80 hover:bg-white/10 transition-all duration-300 flex-shrink-0" },
                React.createElement(IconPlus)
            ),
            React.createElement('input', {
                ref: inputRef,
                type: "text",
                value: text,
                onChange: (e) => setText(e.target.value),
                onKeyDown: handleKeyDown,
                placeholder: "Ask anything...",
                disabled: disabled,
                className: "flex-1 bg-transparent text-[15px] text-white/90 placeholder-white/25 outline-none font-light",
                style: { caretColor: '#D7A86E' }
            }),
            React.createElement('button', {
                onClick: handleSend,
                disabled: !isActive,
                className: `w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 flex-shrink-0 ${
                    isActive
                        ? 'bg-gradient-to-br from-[#D7A86E] to-[#B8925F] text-white shadow-lg hover:shadow-xl hover:scale-105'
                        : 'bg-white/5 text-white/30'
                }`,
                style: isActive ? { boxShadow: '0 4px 20px rgba(215,168,110,0.3)' } : {}
            }, React.createElement(IconSend))
        )
    );
}

function WelcomeScreen({ onExampleClick }) {
    const examples = [
        '学校有哪些奖学金政策？',
        '总结一下歌手大赛的通知',
        '对比一下歌手大赛和思途杯',
        '思途杯什么时候举办？',
    ];
    return React.createElement('div', { className: "flex-1 flex flex-col items-center justify-center px-8 text-center" },
        React.createElement('div', {
            className: "w-16 h-16 rounded-3xl bg-gradient-to-br from-[#D7A86E]/30 to-[#8B5A2B]/20 flex items-center justify-center mb-6 glow",
            style: { backdropFilter: 'blur(20px)', border: '1px solid rgba(215,168,110,0.2)' }
        },
            React.createElement('svg', { width: "28", height: "28", viewBox: "0 0 24 24", fill: "none", stroke: "#D7A86E", strokeWidth: "1.5" },
                React.createElement('path', { d: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" }),
                React.createElement('circle', { cx: "12", cy: "12", r: "3" })
            )
        ),
        React.createElement('h2', { className: "text-2xl font-light text-white/90 mb-2 tracking-wide" }, "文脉搜"),
        React.createElement('p', { className: "text-sm text-white/40 font-light mb-10 tracking-wider" }, "校园知识智能体"),
        React.createElement('div', { className: "w-full space-y-2.5" },
            examples.map((ex, i) =>
                React.createElement('button', {
                    key: i,
                    onClick: () => onExampleClick(ex),
                    className: "w-full text-left px-5 py-3.5 rounded-2xl text-[13px] text-white/55 font-light hover:text-white/85 hover:bg-white/[0.06] transition-all duration-300 group",
                    style: {
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        backdropFilter: 'blur(10px)',
                    }
                },
                    React.createElement('span', { className: "group-hover:tracking-wide transition-all duration-300" }, ex)
                )
            )
        )
    );
}

// ========== 侧边栏 ==========
function Sidebar({ open, onClose, sessions, activeSession, onSelectSession, onNewChat }) {
    return React.createElement(React.Fragment, null,
        React.createElement('div', {
            className: `sidebar-overlay ${open ? 'open' : ''}`,
            onClick: onClose
        }),
        React.createElement('aside', { className: `sidebar ${open ? 'open' : ''} flex flex-col` },
            React.createElement('div', { className: "flex items-center justify-between p-4 border-b border-white/5" },
                React.createElement('div', { className: "flex items-center gap-2" },
                    React.createElement('div', { className: "w-8 h-8 rounded-xl bg-gradient-to-br from-[#D7A86E] to-[#8B5A2B] flex items-center justify-center" },
                        React.createElement(IconSparkle)
                    ),
                    React.createElement('span', { className: "text-sm font-medium text-white/90" }, "文脉搜")
                ),
                React.createElement('button', {
                    onClick: onClose,
                    className: "md:hidden text-white/50 hover:text-white transition-colors p-1"
                }, React.createElement(IconClose))
            ),
            React.createElement('div', { className: "p-3" },
                React.createElement('button', {
                    onClick: onNewChat,
                    className: "w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium text-white/80 hover:text-white transition-all duration-300",
                    style: {
                        background: 'rgba(215,168,110,0.12)',
                        border: '1px solid rgba(215,168,110,0.2)'
                    }
                },
                    React.createElement(IconPlus),
                    'New Chat'
                )
            ),
            React.createElement('div', { className: "flex-1 overflow-y-auto px-3 pb-4" },
                sessions.length === 0
                    ? React.createElement('div', { className: "text-center py-8 text-white/25 text-xs" }, "No conversations yet")
                    : React.createElement('div', { className: "space-y-1" },
                        React.createElement('div', { className: "px-2 py-2 text-[10px] text-white/30 font-light tracking-wider uppercase" }, "Today"),
                        sessions.map((s, i) =>
                            React.createElement('button', {
                                key: i,
                                onClick: () => { onSelectSession(i); onClose(); },
                                className: `w-full text-left px-3 py-2.5 rounded-xl text-[13px] transition-all duration-200 truncate ${
                                    activeSession === i
                                        ? 'text-white bg-white/8'
                                        : 'text-white/50 hover:text-white/80 hover:bg-white/[0.04]'
                                }`
                            }, s.title)
                        )
                    )
            )
        )
    );
}

// ========== Chat 页面 ==========
function ChatPage({ messages, isLoading, status, onSend, onNewChat, sidebarOpen, setSidebarOpen, sessions, activeSession, onSelectSession }) {
    const messagesEndRef = useRef(null);
    const chatContainerRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    const dotColor = status === 'ready' ? 'bg-emerald-400' : status === 'loading' ? 'bg-amber-400 breathe' : 'bg-red-400';
    const dotShadow = status === 'ready' ? '0 0 8px rgba(52,211,153,0.6)' : status === 'loading' ? '0 0 8px rgba(251,191,36,0.6)' : '0 0 8px rgba(248,113,113,0.6)';
    const statusText = status === 'ready' ? '在线' : status === 'loading' ? '思考中' : '离线';

    return React.createElement('div', { className: "flex h-full" },
        React.createElement(Sidebar, {
            open: sidebarOpen,
            onClose: () => setSidebarOpen(false),
            sessions: sessions,
            activeSession: activeSession,
            onSelectSession: onSelectSession,
            onNewChat: onNewChat
        }),
        React.createElement('div', { className: "flex-1 flex flex-col h-full relative overflow-hidden min-w-0" },
            React.createElement('div', { className: "bg-layer" }),
            React.createElement('header', { className: "relative z-20 px-4 pt-3 pb-2" },
                React.createElement('div', { className: "liquid-glass-strong rounded-full px-4 py-2.5 flex items-center justify-between" },
                    React.createElement('button', {
                        onClick: () => setSidebarOpen(true),
                        className: "text-white/70 hover:text-white transition-colors duration-300 p-1"
                    }, React.createElement(IconMenu)),
                    React.createElement('div', { className: "flex flex-col items-center" },
                        React.createElement('span', { className: "text-[10px] tracking-[0.3em] text-white/40 font-light uppercase" }, "Chat"),
                        React.createElement('span', { className: "text-sm font-medium text-white/90 tracking-wide" }, "文脉搜")
                    ),
                    React.createElement('div', { className: "flex items-center gap-1.5 liquid-glass rounded-full px-3 py-1.5" },
                        React.createElement('div', {
                            className: `w-2 h-2 rounded-full ${dotColor} shadow-lg`,
                            style: { boxShadow: dotShadow }
                        }),
                        React.createElement('span', { className: "text-[10px] text-white/60 font-light" }, statusText)
                    )
                )
            ),
            React.createElement('div', {
                ref: chatContainerRef,
                className: "flex-1 overflow-y-auto chat-scroll px-4 pb-2 relative z-10",
                style: { scrollBehavior: 'smooth' }
            },
                messages.length === 0
                    ? React.createElement(WelcomeScreen, { onExampleClick: onSend })
                    : React.createElement('div', { className: "pt-2 pb-4" },
                        messages.map((msg, i) =>
                            React.createElement(ChatBubble, { key: i, message: msg, isLatest: i === messages.length - 1 })
                        ),
                        isLoading && React.createElement(TypingIndicator),
                        React.createElement('div', { ref: messagesEndRef })
                    )
            ),
            React.createElement(InputBar, { onSend: onSend, disabled: isLoading })
        )
    );
}

// ========== Explore 页面 ==========
const EXPLORE_DATA = [
    {
        id: 1,
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
        title: '校园歌手大赛',
        desc: '一年一度的校园歌手大赛即将开幕，今年有来自15个学院的50组选手参加，快来为你喜欢的选手打call！',
        likes: 328,
        comments: 56
    },
    {
        id: 2,
        image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80',
        title: '思途杯编程竞赛',
        desc: '思途杯编程竞赛报名通道已开启，涵盖算法、前端、人工智能三个赛道，总奖金池高达10万元。',
        likes: 215,
        comments: 42
    },
    {
        id: 3,
        image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80',
        title: '图书馆新馆开放',
        desc: '学校新建的图书馆正式投入使用，配备智能借阅系统和24小时自习区，藏书量达200万册。',
        likes: 512,
        comments: 89
    },
    {
        id: 4,
        image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80',
        title: '春季运动会',
        desc: '春季运动会将于下周举行，共设田径、球类、趣味运动三大类项目，欢迎全校师生踊跃参与。',
        likes: 189,
        comments: 31
    }
];

function ExploreCard({ data }) {
    const [liked, setLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(data.likes);

    const toggleLike = () => {
        setLiked(!liked);
        setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    };

    return React.createElement('div', { className: "explore-card" },
        React.createElement('img', { src: data.image, alt: data.title, loading: "lazy" }),
        React.createElement('div', { className: "card-gradient" }),
        React.createElement('div', { className: "absolute bottom-0 left-0 right-0 p-6 pb-24 z-10" },
            React.createElement('h3', { className: "text-xl font-medium text-white mb-2" }, data.title),
            React.createElement('p', { className: "text-sm text-white/60 leading-relaxed mb-4 line-clamp-3" }, data.desc),
            React.createElement('div', { className: "flex items-center gap-4" },
                React.createElement('button', { onClick: toggleLike, className: "flex items-center gap-1.5 text-white/70 hover:text-white transition-colors" },
                    React.createElement(IconHeart, { filled: liked }),
                    React.createElement('span', { className: "text-xs" }, likeCount)
                ),
                React.createElement('button', { className: "flex items-center gap-1.5 text-white/70 hover:text-white transition-colors" },
                    React.createElement(IconComment),
                    React.createElement('span', { className: "text-xs" }, data.comments)
                ),
                React.createElement('button', { className: "flex items-center gap-1.5 text-white/70 hover:text-white transition-colors" },
                    React.createElement(IconShare)
                )
            )
        )
    );
}

function ExplorePage() {
    return React.createElement('div', { className: "h-full w-full relative" },
        React.createElement('div', { className: "explore-snap" },
            EXPLORE_DATA.map(item =>
                React.createElement(ExploreCard, { key: item.id, data: item })
            )
        ),
        React.createElement('div', { className: "absolute top-4 left-0 right-0 z-20 flex justify-center" },
            React.createElement('div', { className: "liquid-glass-strong rounded-full px-5 py-2" },
                React.createElement('span', { className: "text-sm font-medium text-white/90 tracking-wide" }, "Explore")
            )
        )
    );
}

// ========== Campus Market 页面 ==========
const MARKET_DATA = [
    { id: 1, title: '二手自行车', price: '¥280', image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400&q=80', tag: ' bicycle' },
    { id: 2, title: '考研资料全套', price: '¥150', image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&q=80', tag: 'books' },
    { id: 3, title: '宿舍小冰箱', price: '¥200', image: 'https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=400&q=80', tag: 'appliance' },
    { id: 4, title: '吉他', price: '¥450', image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&q=80', tag: 'instrument' },
    { id: 5, title: '台灯', price: '¥35', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', tag: 'daily' },
    { id: 6, title: '显示器 24寸', price: '¥600', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80', tag: 'electronics' },
];

function MarketPage() {
    return React.createElement('div', { className: "h-full w-full relative overflow-hidden" },
        React.createElement('div', { className: "bg-layer" }),
        React.createElement('div', { className: "relative z-10 h-full flex flex-col" },
            React.createElement('header', { className: "px-5 pt-4 pb-3" },
                React.createElement('div', { className: "liquid-glass-strong rounded-full px-5 py-3 flex items-center justify-center" },
                    React.createElement('span', { className: "text-sm font-medium text-white/90 tracking-wide" }, "Campus Market")
                )
            ),
            React.createElement('div', { className: "flex-1 overflow-y-auto px-4 pb-24" },
                React.createElement('div', { className: "grid grid-cols-2 gap-3" },
                    MARKET_DATA.map(item =>
                        React.createElement('div', {
                            key: item.id,
                            className: "liquid-glass rounded-2xl overflow-hidden cursor-pointer hover:bg-white/[0.08] transition-all duration-300"
                        },
                            React.createElement('div', { className: "aspect-square overflow-hidden" },
                                React.createElement('img', { src: item.image, alt: item.title, className: "w-full h-full object-cover" })
                            ),
                            React.createElement('div', { className: "p-3" },
                                React.createElement('h4', { className: "text-sm text-white/80 truncate mb-1" }, item.title),
                                React.createElement('div', { className: "flex items-center justify-between" },
                                    React.createElement('span', { className: "text-sm font-medium text-[#D7A86E]" }, item.price),
                                    React.createElement('span', { className: "text-[10px] text-white/30 px-2 py-0.5 rounded-full bg-white/5" }, item.tag)
                                )
                            )
                        )
                    )
                )
            )
        )
    );
}

// ========== TabBar ==========
function TabBar({ activeTab, onTabChange }) {
    const tabs = [
        { id: 'chat', label: 'Chat', icon: IconMessage },
        { id: 'explore', label: 'Explore', icon: IconExplore },
        { id: 'market', label: 'Campus Market', icon: IconMarket },
    ];
    return React.createElement('nav', { className: "fixed bottom-0 left-0 right-0 z-30 px-4 pb-safe pt-1" },
        React.createElement('div', { className: "liquid-glass rounded-2xl px-2 py-2 flex justify-around items-center mb-3" },
            tabs.map(tab => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;
                return React.createElement('button', {
                    key: tab.id,
                    onClick: () => onTabChange(tab.id),
                    className: `flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-300 ${
                        isActive ? 'tab-active' : 'text-white/40 hover:text-white/60'
                    }`
                },
                    React.createElement(Icon),
                    React.createElement('span', { className: "text-[10px] font-light tracking-wider" }, tab.label)
                );
            })
        )
    );
}

// ========== 主应用 ==========
function App() {
    const [activeTab, setActiveTab] = useState('chat');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeSession, setActiveSession] = useState(-1);
    const [sessions, setSessions] = useState([]);

    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [status, setStatus] = useState('ready');

    const sendMessage = useCallback(async (text) => {
        if (!text.trim()) return;

        const userMsg = {
            role: 'user',
            content: text,
            time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, userMsg]);
        setIsLoading(true);
        setStatus('loading');

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: text,
                    history: messages.slice(-10).map(m => ({ role: m.role, content: m.content })),
                }),
            });

            if (!response.ok) throw new Error('API 请求失败');

            const data = await response.json();

            const aiMsg = {
                role: 'assistant',
                content: data.output,
                thinking: data.thinking || [],
                time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages(prev => [...prev, aiMsg]);
        } catch (err) {
            console.error(err);
            const errorMsg = {
                role: 'assistant',
                content: '抱歉，出现了一些问题。请检查后端服务是否正常运行。',
                time: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
            setStatus('ready');
        }
    }, [messages]);

    const handleNewChat = () => {
        if (messages.length > 0) {
            const firstUserMsg = messages.find(m => m.role === 'user');
            const title = firstUserMsg ? firstUserMsg.content.slice(0, 20) + (firstUserMsg.content.length > 20 ? '...' : '') : 'New Chat';
            setSessions(prev => [{ title, messages }, ...prev]);
        }
        setMessages([]);
        setActiveSession(-1);
    };

    const handleSelectSession = (index) => {
        const session = sessions[index];
        if (session) {
            setMessages(session.messages);
            setActiveSession(index);
        }
    };

    return React.createElement('div', {
        className: "h-screen w-full flex flex-col relative overflow-hidden",
        style: { background: '#1C1715' }
    },
        activeTab === 'chat' && React.createElement(ChatPage, {
            messages: messages,
            isLoading: isLoading,
            status: status,
            onSend: sendMessage,
            onNewChat: handleNewChat,
            sidebarOpen: sidebarOpen,
            setSidebarOpen: setSidebarOpen,
            sessions: sessions,
            activeSession: activeSession,
            onSelectSession: handleSelectSession
        }),
        activeTab === 'explore' && React.createElement(ExplorePage),
        activeTab === 'market' && React.createElement(MarketPage),
        React.createElement(TabBar, { activeTab: activeTab, onTabChange: setActiveTab })
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(App));
document.getElementById('loading-screen').classList.add('hidden');
