// app/(tabs)/index.tsx
import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const { width, height } = Dimensions.get('window');

// ============= RETRO GAME THEME CONSTANTS =============
const GAME_THEME = {
  colors: {
    primary: '#00FF00', // Matrix green
    secondary: '#FF6B00', // Orange
    accent: '#FF00FF', // Magenta
    background: '#0A0A0A', // Dark background
    surface: '#1A1A1A', // Slightly lighter
    text: '#FFFFFF',
    textDim: '#888888',
    border: '#00FF00',
    pixelRed: '#FF0000',
    pixelBlue: '#0088FF',
    pixelYellow: '#FFFF00'
  },
  fonts: {
    retro: 'Courier New',
    digital: 'Digital-7',
    arcade: 'ArcadeClassic'
  }
};

// ============= DATA WITH RETRO NAMES =============
const PROJECTS = [
  {
    id: '1',
    title: "TRAVEL QUEST",
    description: "8-bit journey planner with save/load features",
    icon: "map",
    technologies: ["LARAVEL", "MYSQL", "REACT", "POSTMAN", "GITHUB"],
    level: 3,
    coins: 150
  },
  {
    id: '2',
    title: "WAREHOUSE RAID",
    description: "Inventory management dungeon crawler",
    icon: "database",
    technologies: ["PHP", "MYSQL", "REACT", "POSTMAN", "GITHUB"],
    level: 4,
    coins: 200
  },
  {
    id: '3',
    title: "BARANGAY QUEST",
    description: "Local government RPG simulation",
    icon: "account-group",
    technologies: ["LARAVEL", "COCKROACHDB", "MYSQL", "CHART.JS", "GITHUB"],
    level: 5,
    coins: 250
  },
  {
    id: '4',
    title: "VOTE WARRIOR",
    description: "Secure voting system with boss battles",
    icon: "shield-check",
    technologies: ["REACT", "LARAVEL", "COCKROACHDB", "POSTMAN", "GITHUB"],
    level: 4,
    coins: 180
  },
];

const TECHNICAL_SKILLS = [
  { 
    id: '1',
    category: "WEAPON SKILLS", 
    skills: [
      { name: "PHP", icon: "language-php", color: GAME_THEME.colors.primary, level: 85 },
      { name: "PYTHON", icon: "language-python", color: GAME_THEME.colors.pixelBlue, level: 70 },
      { name: "JAVASCRIPT", icon: "language-javascript", color: GAME_THEME.colors.pixelYellow, level: 90 }
    ],
    categoryIcon: "sword",
    color: GAME_THEME.colors.primary
  },
  { 
    id: '2',
    category: "MAGIC SPELLS", 
    skills: [
      { name: "LARAVEL", icon: "laravel", color: GAME_THEME.colors.pixelRed, level: 88 },
      { name: "REACT.JS", icon: "react", color: GAME_THEME.colors.pixelBlue, level: 85 },
      { name: "TAILWIND CSS", icon: "tailwind", color: "#0D9488", level: 82 }
    ],
    categoryIcon: "magic-staff",
    color: GAME_THEME.colors.accent
  },
  { 
    id: '3',
    category: "INVENTORY", 
    skills: [
      { name: "MYSQL", icon: "database", color: GAME_THEME.colors.pixelBlue, level: 87 },
      { name: "COCKROACHDB", icon: "database", color: "#10B981", level: 75 },
      { name: "DB DESIGN", icon: "database-cog", color: "#4F46E5", level: 80 }
    ],
    categoryIcon: "backpack",
    color: GAME_THEME.colors.secondary
  },
  { 
    id: '4',
    category: "TOOLS", 
    skills: [
      { name: "GIT", icon: "git", color: "#EA580C", level: 90 },
      { name: "GITHUB", icon: "github", color: "#374151", level: 88 },
      { name: "VS CODE", icon: "microsoft-visual-studio-code", color: GAME_THEME.colors.pixelBlue, level: 95 },
      { name: "POSTMAN", icon: "post", color: "#EA580C", level: 83 }
    ],
    categoryIcon: "hammer-wrench",
    color: GAME_THEME.colors.pixelYellow
  },
];

const SOFT_SKILLS = [
  { id: '1', icon: "account-group", label: "PARTY LEADER", description: "Team coordination +10" },
  { id: '2', icon: "lightbulb", label: "PUZZLE SOLVER", description: "Problem-solving +15" },
  { id: '3', icon: "clock", label: "TIME MAGE", description: "Efficiency +12" },
  { id: '4', icon: "message-text", label: "COMMUNICATOR", description: "Clarity +14" },
  { id: '5', icon: "target", label: "ADAPTABLE", description: "Flexibility +13" },
  { id: '6', icon: "check-circle", label: "DETAIL HUNTER", description: "Precision +16" },
];

const STATS = {
  level: 23,
  exp: 1850,
  nextLevelExp: 2000,
  hp: 125,
  mp: 80,
  coins: 1250
};

// ============= PIXEL ART COMPONENTS =============
const PixelBorder = ({ children, size = 2, color = GAME_THEME.colors.primary, style = {} }: any) => (
  <View style={[{
    borderWidth: size,
    borderColor: color,
    borderStyle: 'solid',
    position: 'relative',
    padding: size,
  }, style]}>
    {/* Top-left corner */}
    <View style={{
      position: 'absolute',
      top: -size,
      left: -size,
      width: size * 3,
      height: size,
      backgroundColor: color,
    }} />
    <View style={{
      position: 'absolute',
      top: -size,
      left: -size,
      width: size,
      height: size * 3,
      backgroundColor: color,
    }} />
    
    {/* Top-right corner */}
    <View style={{
      position: 'absolute',
      top: -size,
      right: -size,
      width: size * 3,
      height: size,
      backgroundColor: color,
    }} />
    <View style={{
      position: 'absolute',
      top: -size,
      right: -size,
      width: size,
      height: size * 3,
      backgroundColor: color,
    }} />
    
    {/* Bottom-left corner */}
    <View style={{
      position: 'absolute',
      bottom: -size,
      left: -size,
      width: size * 3,
      height: size,
      backgroundColor: color,
    }} />
    <View style={{
      position: 'absolute',
      bottom: -size,
      left: -size,
      width: size,
      height: size * 3,
      backgroundColor: color,
    }} />
    
    {/* Bottom-right corner */}
    <View style={{
      position: 'absolute',
      bottom: -size,
      right: -size,
      width: size * 3,
      height: size,
      backgroundColor: color,
    }} />
    <View style={{
      position: 'absolute',
      bottom: -size,
      right: -size,
      width: size,
      height: size * 3,
      backgroundColor: color,
    }} />
    
    {children}
  </View>
);

const HealthBar = ({ current, max, label = 'HP', color = GAME_THEME.colors.pixelRed }: any) => {
  const percentage = (current / max) * 100;
  
  return (
    <View style={{ marginVertical: 4 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 2 }}>
        <Text style={{ color: GAME_THEME.colors.text, fontSize: 12, fontFamily: 'monospace' }}>
          {label}
        </Text>
        <Text style={{ color: GAME_THEME.colors.text, fontSize: 12, fontFamily: 'monospace' }}>
          {current}/{max}
        </Text>
      </View>
      <PixelBorder size={1} color={color}>
        <View style={{
          height: 12,
          backgroundColor: GAME_THEME.colors.background,
          overflow: 'hidden',
        }}>
          <Animated.View style={{
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: color,
          }} />
        </View>
      </PixelBorder>
    </View>
  );
};

// ============= FLIP CARD COMPONENT =============
const FlipCard = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const flipAnim = useRef(new Animated.Value(0)).current;
  const [showGif, setShowGif] = useState(false);

  const frontInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  const handleFlip = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    if (!isFlipped) {
      Animated.spring(flipAnim, {
        toValue: 180,
        friction: 8,
        tension: 10,
        useNativeDriver: true,
      }).start();
      setIsFlipped(true);
      
      // Show GIF for 3 seconds then flip back
      setShowGif(true);
      setTimeout(() => {
        Animated.spring(flipAnim, {
          toValue: 0,
          friction: 8,
          tension: 10,
          useNativeDriver: true,
        }).start();
        setIsFlipped(false);
        setShowGif(false);
      }, 3000);
    }
  };

  return (
    <TouchableOpacity onPress={handleFlip} activeOpacity={0.9}>
      <View style={styles.flipContainer}>
        <Animated.View style={[styles.flipCard, frontAnimatedStyle, styles.flipCardFront]}>
          <PixelBorder size={3} color={GAME_THEME.colors.primary} style={styles.photoFrame}>
            <Image
              source={require('../../assets/images/ivan.jpg')}
              style={styles.photoImage}
              resizeMode="cover"
            />
          </PixelBorder>
          <View style={styles.flipHint}>
            <Icon name="rotate-3d-variant" size={16} color={GAME_THEME.colors.primary} />
            <Text style={styles.flipHintText}>TAP TO FLIP</Text>
          </View>
        </Animated.View>
        
        <Animated.View style={[styles.flipCard, backAnimatedStyle, styles.flipCardBack]}>
          <PixelBorder size={3} color={GAME_THEME.colors.accent} style={styles.gifFrame}>
            {showGif ? (
              <Image
                source={require('../../assets/images/street.gif')}
                style={styles.gifImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.gifPlaceholder}>
                <Icon name="image" size={40} color={GAME_THEME.colors.textDim} />
                <Text style={styles.gifPlaceholderText}>GIF LOADING...</Text>
              </View>
            )}
          </PixelBorder>
          <View style={styles.flipHintBack}>
            <Icon name="street-view" size={16} color={GAME_THEME.colors.accent} />
            <Text style={styles.flipHintTextBack}>STREET MODE</Text>
          </View>
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

// ============= PROFILE LEVEL BADGE COMPONENT =============
const ProfileLevelBadge = ({ level, size = 50 }: any) => {
  const [isBadgeFlipped, setIsBadgeFlipped] = useState(false);
  const badgeFlipAnim = useRef(new Animated.Value(0)).current;

  const frontInterpolate = badgeFlipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = badgeFlipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const handleBadgePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    if (!isBadgeFlipped) {
      Animated.spring(badgeFlipAnim, {
        toValue: 180,
        friction: 8,
        tension: 10,
        useNativeDriver: true,
      }).start();
      setIsBadgeFlipped(true);
      
      // Flip back after 2 seconds
      setTimeout(() => {
        Animated.spring(badgeFlipAnim, {
          toValue: 0,
          friction: 8,
          tension: 10,
          useNativeDriver: true,
        }).start();
        setIsBadgeFlipped(false);
      }, 2000);
    }
  };

  return (
    <TouchableOpacity onPress={handleBadgePress} activeOpacity={0.8}>
      <View style={styles.profileBadgeContainer}>
        <Animated.View style={[
          styles.profileBadge,
          {
            transform: [{ rotateY: frontInterpolate }],
            backfaceVisibility: 'hidden',
          }
        ]}>
          <View style={[styles.levelBadge, { width: size, height: size }]}>
            <Text style={styles.levelText}>Lv{level}</Text>
          </View>
        </Animated.View>
        
        <Animated.View style={[
          styles.profileBadge,
          styles.profileBadgeBack,
          {
            transform: [{ rotateY: backInterpolate }],
            backfaceVisibility: 'hidden',
          }
        ]}>
          <View style={[styles.profileImageBadge, { width: size, height: size }]}>
            <Image
              source={require('../../assets/images/ivan.jpg')}
              style={styles.profileBadgeImage}
              resizeMode="cover"
            />
            <View style={styles.levelOverlay}>
              <Text style={styles.levelOverlayText}>Lv{level}</Text>
            </View>
          </View>
        </Animated.View>
      </View>
    </TouchableOpacity>
  );
};

// ============= RETRO CHATBOT =============
const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<any[]>([
    {
      id: '1',
      text: "GREETINGS, PLAYER! I'M KIRK-BOT 3000. TYPE 'HELP' FOR COMMANDS.",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [blinking, setBlinking] = useState(true);

  // Blinking cursor effect
  useEffect(() => {
    const interval = setInterval(() => {
      setBlinking(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const handleSelectSound = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    
    await handleSelectSound();
    const userMessage = input.trim().toUpperCase();
    setInput('');
    
    const userMsg = {
      id: Date.now().toString(),
      text: userMessage,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    // Retro-style responses
    setTimeout(() => {
      let response = "";
      const msg = userMessage.toLowerCase();
      
      if (msg.includes('skill') || msg.includes('ability')) {
        response = "KIRK'S SKILL SET:\nPHP: LV85\nLARAVEL: LV88\nREACT: LV85\nMYSQL: LV87\nTYPE 'PROJECTS' FOR QUESTS";
      } else if (msg.includes('project') || msg.includes('quest')) {
        response = "ACTIVE QUESTS:\nTRAVEL QUEST (LV3)\nWAREHOUSE RAID (LV4)\nBARANGAY QUEST (LV5)\nVOTE WARRIOR (LV4)";
      } else if (msg.includes('contact') || msg.includes('email')) {
        response = "CONTACT INFO:\nEMAIL: SINADJANIVAN@GMAIL.COM\nPHONE: +63 909 978 79071\nGITHUB: /CELIVANNN\nSTATUS: AVAILABLE FOR MISSIONS";
      } else if (msg.includes('help') || msg.includes('command')) {
        response = "AVAILABLE COMMANDS:\nSKILLS - VIEW ABILITIES\nPROJECTS - VIEW QUESTS\nCONTACT - GET INFO\nSTATS - PLAYER STATUS\nCLEAR - RESET CHAT";
      } else if (msg.includes('stat') || msg.includes('level')) {
        response = `PLAYER STATS:\nLEVEL: ${STATS.level}\nEXP: ${STATS.exp}/${STATS.nextLevelExp}\nHP: ${STATS.hp}/125\nCOINS: ${STATS.coins}`;
      } else {
        response = "COMMAND NOT RECOGNIZED. TYPE 'HELP' FOR AVAILABLE COMMANDS.";
      }
      
      const botMsg = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
      setIsLoading(false);
    }, 1000);
  };

  const clearChat = async () => {
    await handleSelectSound();
    setMessages([{
      id: '1',
      text: "CHAT RESET. GREETINGS, PLAYER!",
      sender: 'bot',
      timestamp: new Date()
    }]);
  };

  return (
    <>
      {!isOpen && (
        <TouchableOpacity
          style={styles.chatButton}
          onPress={async () => {
            await handleSelectSound();
            setIsOpen(true);
          }}
          activeOpacity={0.8}
        >
          <Icon name="robot" size={20} color={GAME_THEME.colors.text} />
          <View style={styles.chatPing} />
        </TouchableOpacity>
      )}

      <Modal
        visible={isOpen}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsOpen(false)}
      >
        <View style={styles.chatModal}>
          <PixelBorder size={3} color={GAME_THEME.colors.primary} style={styles.chatContainer}>
            {/* Header */}
            <View style={styles.chatHeader}>
              <View style={styles.chatHeaderLeft}>
                <Icon name="robot" size={20} color={GAME_THEME.colors.primary} />
                <Text style={styles.chatHeaderTitle}>KIRK-BOT 3000</Text>
              </View>
              <TouchableOpacity 
                onPress={async () => {
                  await handleSelectSound();
                  setIsOpen(false);
                }}
              >
                <Icon name="close" size={20} color={GAME_THEME.colors.text} />
              </TouchableOpacity>
            </View>

            {/* Messages */}
            <ScrollView style={styles.chatMessages}>
              {messages.map((msg) => (
                <View
                  key={msg.id}
                  style={[
                    styles.messageContainer,
                    msg.sender === 'user' ? styles.userMessageContainer : styles.botMessageContainer
                  ]}
                >
                  <Text style={[
                    styles.messageText,
                    msg.sender === 'user' ? styles.userMessageText : styles.botMessageText
                  ]}>
                    {msg.text}
                  </Text>
                </View>
              ))}
              
              {isLoading && (
                <View style={styles.botMessageContainer}>
                  <Text style={styles.botMessageText}>
                    PROCESSING COMMAND{blinking ? '_' : ''}
                  </Text>
                </View>
              )}
            </ScrollView>

            {/* Input */}
            <View style={styles.chatInputContainer}>
              <PixelBorder size={2} color={GAME_THEME.colors.primary}>
                <TextInput
                  style={styles.chatInput}
                  value={input}
                  onChangeText={setInput}
                  placeholder="TYPE COMMAND..."
                  placeholderTextColor={GAME_THEME.colors.textDim}
                  multiline
                  editable={!isLoading}
                  onSubmitEditing={sendMessage}
                />
              </PixelBorder>
              <View style={styles.chatActions}>
                <TouchableOpacity 
                  style={styles.chatActionButton}
                  onPress={sendMessage}
                  disabled={!input.trim() || isLoading}
                >
                  <Text style={styles.chatActionText}>SEND [ENTER]</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={styles.chatActionButton}
                  onPress={clearChat}
                >
                  <Text style={styles.chatActionText}>CLEAR [ESC]</Text>
                </TouchableOpacity>
              </View>
            </View>
          </PixelBorder>
        </View>
      </Modal>
    </>
  );
};

// ============= MAIN COMPONENT =============
export default function PortfolioScreen() {
  const [activeSection, setActiveSection] = useState('stats');
  const scrollViewRef = useRef<ScrollView>(null);
  const [age, setAge] = useState(0);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scanlineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    calculateAge();
    
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Scanline animation
    Animated.loop(
      Animated.timing(scanlineAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const calculateAge = () => {
    const birthDate = new Date(2004, 10, 23);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    setAge(age);
  };

  const handleSelectSound = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const renderStatsSection = () => (
    <View style={styles.section}>
      <PixelBorder size={3} color={GAME_THEME.colors.primary} style={styles.statsCard}>
        <View style={styles.statsHeader}>
          <Text style={styles.sectionTitle}>PLAYER STATS</Text>
          <ProfileLevelBadge level={STATS.level} size={60} />
        </View>
        
        <HealthBar current={STATS.hp} max={125} label="HP" color={GAME_THEME.colors.pixelRed} />
        <HealthBar current={STATS.mp} max={80} label="MP" color={GAME_THEME.colors.pixelBlue} />
        
        <View style={styles.expBar}>
          <Text style={styles.expLabel}>EXP: {STATS.exp}/{STATS.nextLevelExp}</Text>
          <View style={styles.expContainer}>
            <View style={[styles.expFill, { width: `${(STATS.exp/STATS.nextLevelExp)*100}%` }]} />
          </View>
        </View>
        
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Icon name="coin" size={24} color={GAME_THEME.colors.pixelYellow} />
            <Text style={styles.statValue}>{STATS.coins}</Text>
            <Text style={styles.statLabel}>COINS</Text>
          </View>
          
          <View style={styles.statItem}>
            <Icon name="calendar" size={24} color={GAME_THEME.colors.primary} />
            <Text style={styles.statValue}>{age}</Text>
            <Text style={styles.statLabel}>AGE</Text>
          </View>
          
          <View style={styles.statItem}>
            <Icon name="map-marker" size={24} color={GAME_THEME.colors.accent} />
            <Text style={styles.statValue}>CDO</Text>
            <Text style={styles.statLabel}>LOCATION</Text>
          </View>
        </View>
        
        {/* Add flip instructions */}
        <View style={styles.flipInstructionContainer}>
          <Icon name="information" size={14} color={GAME_THEME.colors.textDim} />
          <Text style={styles.flipInstructionText}>
            TAP ON LEVEL BADGE TO SEE PROFILE PICTURE
          </Text>
        </View>
      </PixelBorder>
    </View>
  );

  const renderCharacterSection = () => (
    <View style={[styles.section, styles.mutedSection]}>
      <PixelBorder size={3} color={GAME_THEME.colors.secondary} style={styles.characterCard}>
        <View style={styles.characterHeader}>
          <Icon name="account" size={24} color={GAME_THEME.colors.text} />
          <Text style={styles.sectionTitle}>CHARACTER INFO</Text>
        </View>
        
        <View style={styles.characterGrid}>
          <View style={styles.characterAvatar}>
            {/* Replace the static photo with FlipCard component */}
            <FlipCard />
          </View>
          
          <View style={styles.characterInfo}>
            <Text style={styles.characterName}>KIRK IVAN R. SINADJAN</Text>
            <Text style={styles.characterClass}>FULL-STACK WARRIOR</Text>
            
            <View style={styles.characterDetails}>
              <View style={styles.detailItem}>
                <Icon name="book" size={16} color={GAME_THEME.colors.textDim} />
                <Text style={styles.detailText}>USTP CDO • 3rd YEAR-BSIT</Text>
              </View>
              
              <View style={styles.detailItem}>
                <Icon name="home" size={16} color={GAME_THEME.colors.textDim} />
                <Text style={styles.detailText}>BAUNGON, BUKIDNON</Text>
              </View>
              
              <View style={styles.detailItem}>
                <Icon name="cake" size={16} color={GAME_THEME.colors.textDim} />
                <Text style={styles.detailText}>BORN: NOV 23, 2004</Text>
              </View>
              
              <View style={styles.detailItem}>
                <Icon name="numeric" size={16} color={GAME_THEME.colors.textDim} />
                <Text style={styles.detailText}>AGE: {age}</Text>
              </View>
            </View>
          </View>
        </View>
        
        {/* About Me Section */}
        <PixelBorder size={2} color={GAME_THEME.colors.accent} style={styles.aboutCard}>
          <View style={styles.aboutHeader}>
            <Icon name="information" size={18} color={GAME_THEME.colors.accent} />
            <Text style={styles.aboutTitle}>ABOUT ME</Text>
          </View>
          
          <Text style={styles.aboutText}>
            I am <Text style={styles.highlight}>Kirk Ivan Sinadjan</Text>, a dedicated {age}-year-old web developer hailing from <Text style={styles.highlight}>Imbatug, Baungon, Bukidnon</Text>. Currently, I am pursuing a <Text style={styles.highlight}>Bachelor of Science in Information Technology</Text> at the University of Science and Technology of Southern Philippines – Cagayan de Oro Campus.
          </Text>
          
          <Text style={styles.aboutText}>
            Born on <Text style={styles.highlight}>November 23, 2004</Text>, my journey in web development is driven by continuous curiosity and a commitment to creating meaningful technological solutions. I believe that exceptional software should not only function flawlessly but also deliver outstanding user experiences.
          </Text>
          
          <PixelBorder size={1} color={GAME_THEME.colors.primary} style={styles.philosophyCard}>
            <View style={styles.philosophyHeader}>
              <Icon name="target" size={16} color={GAME_THEME.colors.primary} />
              <Text style={styles.philosophyTitle}>DEVELOPMENT PHILOSOPHY</Text>
            </View>
            <Text style={styles.philosophyText}>
              My approach to every project is guided by three fundamental principles: 
              <Text style={styles.highlight}> clarity in code architecture</Text>, 
              <Text style={styles.highlight}> empathy for end-users</Text>, and 
              <Text style={styles.highlight}> excellence in execution</Text>. 
              The most effective solutions emerge when innovative technology aligns with genuine human needs.
            </Text>
          </PixelBorder>
        </PixelBorder>
        
        {/* Status badge */}
        <View style={styles.statusContainer}>
          <View style={styles.statusIndicator}>
            <View style={styles.statusDot} />
            <Text style={styles.statusIndicatorText}>STATUS: AVAILABLE FOR MISSIONS</Text>
          </View>
        </View>
      </PixelBorder>
    </View>
  );

  const renderSkillsSection = () => (
    <View style={styles.section}>
      <PixelBorder size={3} color={GAME_THEME.colors.accent} style={styles.skillsCard}>
        <View style={styles.skillsHeader}>
          <Icon name="sword" size={24} color={GAME_THEME.colors.text} />
          <Text style={styles.sectionTitle}>SKILL TREE</Text>
        </View>
        
        <FlatList
          data={TECHNICAL_SKILLS}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <PixelBorder size={2} color={item.color} style={styles.skillCategoryCard}>
              <View style={styles.skillCategoryHeader}>
                <Icon name={item.categoryIcon} size={20} color={item.color} />
                <Text style={[styles.skillCategoryTitle, { color: item.color }]}>
                  {item.category}
                </Text>
              </View>
              
              <View style={styles.skillItems}>
                {item.skills.map((skill, index) => (
                  <TouchableOpacity 
                    key={index}
                    style={styles.skillItem}
                    onPress={handleSelectSound}
                    activeOpacity={0.7}
                  >
                    <View style={styles.skillIconContainer}>
                      <Icon name={skill.icon} size={20} color={skill.color} />
                    </View>
                    <View style={styles.skillInfo}>
                      <Text style={styles.skillName}>{skill.name}</Text>
                      <View style={styles.skillLevelBar}>
                        <View style={[styles.skillLevelFill, { width: `${skill.level}%` }]} />
                      </View>
                      <Text style={styles.skillLevelText}>LV{skill.level}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </PixelBorder>
          )}
        />
      </PixelBorder>
    </View>
  );

  const renderProjectsSection = () => (
    <View style={[styles.section, styles.mutedSection]}>
      <PixelBorder size={3} color={GAME_THEME.colors.primary} style={styles.projectsCard}>
        <View style={styles.projectsHeader}>
          <Icon name="sword-cross" size={24} color={GAME_THEME.colors.text} />
          <Text style={styles.sectionTitle}>ACTIVE QUESTS</Text>
        </View>
        
        <FlatList
          data={PROJECTS}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity 
              style={styles.projectCard}
              onPress={async () => {
                await handleSelectSound();
              }}
              activeOpacity={0.7}
            >
              <PixelBorder size={2} color={GAME_THEME.colors.secondary} style={styles.projectCardInner}>
                <View style={styles.projectHeader}>
                  <View style={styles.projectLevel}>
                    <View style={styles.projectLevelBadge}>
                      <Text style={styles.projectLevelText}>Lv{item.level}</Text>
                    </View>
                  </View>
                  <View style={styles.projectTitleContainer}>
                    <Text style={styles.projectTitle}>{item.title}</Text>
                    <View style={styles.projectReward}>
                      <Icon name="coin" size={14} color={GAME_THEME.colors.pixelYellow} />
                      <Text style={styles.projectCoins}>+{item.coins}</Text>
                    </View>
                  </View>
                  <Icon name={item.icon} size={24} color={GAME_THEME.colors.primary} />
                </View>
                
                <Text style={styles.projectDescription}>{item.description}</Text>
                
                <View style={styles.projectTechnologies}>
                  {item.technologies.map((tech, index) => (
                    <View key={index} style={styles.techTag}>
                      <Text style={styles.techTagText}>{tech}</Text>
                    </View>
                  ))}
                </View>
                
                <View style={styles.projectFooter}>
                  <Text style={styles.projectLink}>[PRESS START] TO VIEW CODE</Text>
                </View>
              </PixelBorder>
            </TouchableOpacity>
          )}
        />
      </PixelBorder>
    </View>
  );

  const renderSoftSkillsSection = () => (
    <View style={styles.section}>
      <PixelBorder size={3} color={GAME_THEME.colors.accent} style={styles.softSkillsCard}>
        <View style={styles.softSkillsHeader}>
          <Icon name="shield" size={24} color={GAME_THEME.colors.text} />
          <Text style={styles.sectionTitle}>PERKS & ABILITIES</Text>
        </View>
        
        <View style={styles.softSkillsGrid}>
          {SOFT_SKILLS.map((item) => (
            <PixelBorder key={item.id} size={2} color={GAME_THEME.colors.secondary} style={styles.softSkillCard}>
              <View style={styles.softSkillIcon}>
                <Icon name={item.icon} size={24} color={GAME_THEME.colors.primary} />
              </View>
              <Text style={styles.softSkillLabel}>{item.label}</Text>
              <Text style={styles.softSkillDescription}>{item.description}</Text>
            </PixelBorder>
          ))}
        </View>
      </PixelBorder>
    </View>
  );

  const renderContactSection = () => (
    <View style={[styles.section, styles.mutedSection]}>
      <PixelBorder size={3} color={GAME_THEME.colors.primary} style={styles.contactCard}>
        <View style={styles.contactHeader}>
          <Icon name="contacts" size={24} color={GAME_THEME.colors.text} />
          <Text style={styles.sectionTitle}>CONTACT / SAVE POINT</Text>
        </View>
        
        <View style={styles.contactGrid}>
          <TouchableOpacity 
            style={styles.contactItem}
            onPress={async () => {
              await handleSelectSound();
            }}
            activeOpacity={0.7}
          >
            <Icon name="email" size={24} color={GAME_THEME.colors.primary} />
            <Text style={styles.contactLabel}>EMAIL</Text>
            <Text style={styles.contactValue}>SINADJANIVAN@GMAIL.COM</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.contactItem}
            onPress={async () => {
              await handleSelectSound();
            }}
            activeOpacity={0.7}
          >
            <Icon name="phone" size={24} color={GAME_THEME.colors.primary} />
            <Text style={styles.contactLabel}>PHONE</Text>
            <Text style={styles.contactValue}>+63 909 978 79071</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.contactItem}
            onPress={async () => {
              await handleSelectSound();
            }}
            activeOpacity={0.7}
          >
            <Icon name="github" size={24} color={GAME_THEME.colors.primary} />
            <Text style={styles.contactLabel}>GITHUB</Text>
            <Text style={styles.contactValue}>/CELIVANNN</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.contactItem}
            onPress={async () => {
              await handleSelectSound();
            }}
            activeOpacity={0.7}
          >
            <Icon name="facebook" size={24} color={GAME_THEME.colors.primary} />
            <Text style={styles.contactLabel}>FACEBOOK</Text>
            <Text style={styles.contactValue}>KIRK IVAN SINADJAN</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.statusMessage}>
          <Icon name="check-circle" size={16} color={GAME_THEME.colors.primary} />
          <Text style={styles.contactStatusText}>STATUS: AVAILABLE FOR MISSIONS</Text>
        </View>
      </PixelBorder>
    </View>
  );

  const renderNavigation = () => (
    <PixelBorder size={3} color={GAME_THEME.colors.primary} style={styles.navBar}>
      <View style={styles.navLogo}>
        <Icon name="gamepad-variant" size={20} color={GAME_THEME.colors.primary} />
        <Text style={styles.navLogoText}>KIRK.EXE</Text>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.navItems}>
        {['stats', 'character', 'skills', 'projects', 'perks', 'contact'].map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.navItem,
              activeSection === item && styles.activeNavItem
            ]}
            onPress={async () => {
              await handleSelectSound();
              setActiveSection(item);
              let yPosition = 0;
              switch(item) {
                case 'stats': yPosition = 0; break;
                case 'character': yPosition = 400; break;
                case 'skills': yPosition = 900; break;
                case 'projects': yPosition = 1600; break;
                case 'perks': yPosition = 2200; break;
                case 'contact': yPosition = 2800; break;
              }
              scrollViewRef.current?.scrollTo({ y: yPosition, animated: true });
            }}
          >
            <Text style={[
              styles.navItemText,
              activeSection === item && styles.activeNavItemText
            ]}>
              {item.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </PixelBorder>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Scanline overlay for retro effect */}
      <Animated.View 
        style={[
          styles.scanline,
          {
            transform: [{
              translateY: scanlineAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [0, height]
              })
            }]
          }
        ]} 
      />
      
      {renderNavigation()}
      
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {renderStatsSection()}
          {renderCharacterSection()}
          {renderSkillsSection()}
          {renderProjectsSection()}
          {renderSoftSkillsSection()}
          {renderContactSection()}
          
          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              © {new Date().getFullYear()} KIRK IVAN SINADJAN • PRESS ANY BUTTON TO CONTINUE
            </Text>
          </View>
        </Animated.View>
      </ScrollView>

      <Chatbot />
    </SafeAreaView>
  );
}

// ============= STYLES =============
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GAME_THEME.colors.background,
  },
  scanline: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(0, 255, 0, 0.1)',
    zIndex: 1000,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: GAME_THEME.colors.surface,
    margin: 8,
    marginBottom: 0,
  },
  navLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navLogoText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: GAME_THEME.colors.primary,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  navItems: {
    flex: 1,
  },
  navItem: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginHorizontal: 4,
  },
  activeNavItem: {
    backgroundColor: GAME_THEME.colors.primary + '20',
  },
  navItemText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  activeNavItemText: {
    color: GAME_THEME.colors.primary,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  mutedSection: {
    backgroundColor: GAME_THEME.colors.surface + '50',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 16,
  },
  
  // Flip Card Styles
  flipContainer: {
    width: 140,
    height: 140,
    position: 'relative',
  },
  flipCard: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backfaceVisibility: 'hidden',
  },
  flipCardFront: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  flipCardBack: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoFrame: {
    width: 180,
    height: 200,
    backgroundColor: GAME_THEME.colors.background,
    overflow: 'hidden',
  },
  photoImage: {
    width: '100%',
    height: '120%',
  },
  gifFrame: {
    width: 120,
    height: 120,
    backgroundColor: GAME_THEME.colors.background,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gifImage: {
    width: '100%',
    height: '100%',
  },
  gifPlaceholder: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GAME_THEME.colors.surface,
  },
  gifPlaceholderText: {
    fontSize: 10,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    marginTop: 8,
  },
  flipHint: {
    position: 'absolute',
    bottom: -50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: GAME_THEME.colors.surface,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: GAME_THEME.colors.primary,
  },
  flipHintBack: {
    position: 'absolute',
    bottom: -20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: GAME_THEME.colors.surface,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: GAME_THEME.colors.accent,
  },
  flipHintText: {
    fontSize: 10,
    color: GAME_THEME.colors.primary,
    fontFamily: 'monospace',
  },
  flipHintTextBack: {
    fontSize: 10,
    color: GAME_THEME.colors.accent,
    fontFamily: 'monospace',
  },

  // Profile Level Badge Styles
  profileBadgeContainer: {
    width: 60,
    height: 60,
    position: 'relative',
  },
  profileBadge: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    backfaceVisibility: 'hidden',
  },
  profileBadgeBack: {
    backfaceVisibility: 'hidden',
  },
  levelBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: GAME_THEME.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: GAME_THEME.colors.text,
  },
  levelText: {
    color: GAME_THEME.colors.text,
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  profileImageBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    borderColor: GAME_THEME.colors.text,
    overflow: 'hidden',
    position: 'relative',
  },
  profileBadgeImage: {
    width: '100%',
    height: '100%',
  },
  levelOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 255, 0, 0.8)',
    paddingVertical: 2,
    alignItems: 'center',
  },
  levelOverlayText: {
    color: GAME_THEME.colors.text,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },

  // Stats Section
  statsCard: {
    backgroundColor: GAME_THEME.colors.surface,
    padding: 16,
    gap: 16,
  },
  statsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  expBar: {
    marginVertical: 8,
  },
  expLabel: {
    color: GAME_THEME.colors.text,
    fontSize: 12,
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  expContainer: {
    height: 10,
    backgroundColor: GAME_THEME.colors.background,
    borderRadius: 5,
    overflow: 'hidden',
  },
  expFill: {
    height: '100%',
    backgroundColor: GAME_THEME.colors.primary,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  statItem: {
    alignItems: 'center',
    gap: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
  },
  statLabel: {
    fontSize: 10,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  flipInstructionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 12,
    padding: 8,
    backgroundColor: GAME_THEME.colors.surface,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: GAME_THEME.colors.border,
  },
  flipInstructionText: {
    fontSize: 10,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    textAlign: 'center',
  },

  // Character Section
  characterCard: {
    backgroundColor: GAME_THEME.colors.surface,
    padding: 16,
    gap: 16,
  },
  characterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  characterGrid: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  characterAvatar: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  characterInfo: {
    flex: 2,
    maxWidth: '60%',
  },
  characterName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  characterClass: {
    fontSize: 12,
    color: GAME_THEME.colors.primary,
    fontFamily: 'monospace',
    marginBottom: 12,
    letterSpacing: 1,
  },
  characterDetails: {
    gap: 6,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 10,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
  },
  
  // About Me Section
  aboutCard: {
    backgroundColor: GAME_THEME.colors.background,
    padding: 16,
    marginTop: 16,
    gap: 12,
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: GAME_THEME.colors.accent,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  aboutText: {
    fontSize: 15,
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    lineHeight: 18,
    marginBottom: 10,
  },
  highlight: {
    color: GAME_THEME.colors.primary,
    fontWeight: 'bold',
  },
  philosophyCard: {
    backgroundColor: GAME_THEME.colors.surface,
    padding: 12,
    marginTop: 8,
    gap: 8,
  },
  philosophyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  philosophyTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: GAME_THEME.colors.primary,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  philosophyText: {
    fontSize: 11,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    lineHeight: 16,
  },
  statusContainer: {
    marginTop: 12,
    alignItems: 'center',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: GAME_THEME.colors.surface,
    borderRadius: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: GAME_THEME.colors.primary,
  },
  statusIndicatorText: {
    fontSize: 12,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
  },
  
  // Skills Section
  skillsCard: {
    backgroundColor: GAME_THEME.colors.surface,
    padding: 16,
    gap: 16,
  },
  skillsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  skillCategoryCard: {
    flex: 1,
    margin: 6,
    backgroundColor: GAME_THEME.colors.background,
    padding: 12,
    gap: 12,
  },
  skillCategoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  skillCategoryTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  skillItems: {
    gap: 8,
  },
  skillItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 8,
    backgroundColor: GAME_THEME.colors.surface,
    borderRadius: 4,
  },
  skillIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 4,
    backgroundColor: GAME_THEME.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skillInfo: {
    flex: 1,
  },
  skillName: {
    fontSize: 8,
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    marginBottom: 2,
  },
  skillLevelBar: {
    height: 4,
    backgroundColor: GAME_THEME.colors.background,
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 2,
  },
  skillLevelFill: {
    height: '100%',
    backgroundColor: GAME_THEME.colors.primary,
  },
  skillLevelText: {
    fontSize: 9,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
  },
  
  // Projects Section
  projectsCard: {
    backgroundColor: GAME_THEME.colors.surface,
    padding: 16,
    gap: 16,
  },
  projectsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  projectCard: {
    marginBottom: 12,
  },
  projectCardInner: {
    backgroundColor: GAME_THEME.colors.background,
    padding: 12,
    gap: 12,
  },
  projectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  projectLevel: {
    marginRight: 4,
  },
  projectLevelBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: GAME_THEME.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  projectLevelText: {
    fontSize: 12,
    color: GAME_THEME.colors.text,
    fontWeight: 'bold',
    fontFamily: 'monospace',
  },
  projectTitleContainer: {
    flex: 1,
  },
  projectTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  projectReward: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  projectCoins: {
    fontSize: 11,
    color: GAME_THEME.colors.pixelYellow,
    fontFamily: 'monospace',
  },
  projectDescription: {
    fontSize: 12,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    lineHeight: 16,
  },
  projectTechnologies: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  techTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: GAME_THEME.colors.surface,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: GAME_THEME.colors.border,
  },
  techTagText: {
    fontSize: 10,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
  },
  projectFooter: {
    alignItems: 'center',
    marginTop: 4,
  },
  projectLink: {
    fontSize: 10,
    color: GAME_THEME.colors.primary,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  
  // Soft Skills Section
  softSkillsCard: {
    backgroundColor: GAME_THEME.colors.surface,
    padding: 16,
    gap: 16,
  },
  softSkillsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  softSkillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'center',
  },
  softSkillCard: {
    width: width * 0.42,
    backgroundColor: GAME_THEME.colors.background,
    padding: 12,
    gap: 8,
    alignItems: 'center',
  },
  softSkillIcon: {
    width: 40,
    height: 40,
    borderRadius: 4,
    backgroundColor: GAME_THEME.colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  softSkillLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    textAlign: 'center',
  },
  softSkillDescription: {
    fontSize: 10,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    textAlign: 'center',
    lineHeight: 12,
  },
  
  // Contact Section
  contactCard: {
    backgroundColor: GAME_THEME.colors.surface,
    padding: 16,
    gap: 16,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  contactGrid: {
    gap: 12,
  },
  contactItem: {
    backgroundColor: GAME_THEME.colors.background,
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
    gap: 8,
  },
  contactLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: GAME_THEME.colors.primary,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  contactValue: {
    fontSize: 11,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    textAlign: 'center',
  },
  statusMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  contactStatusText: {
    fontSize: 12,
    color: GAME_THEME.colors.primary,
    fontFamily: 'monospace',
  },
  
  // Footer
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: 'center',
    backgroundColor: GAME_THEME.colors.surface,
  },
  footerText: {
    fontSize: 10,
    color: GAME_THEME.colors.textDim,
    fontFamily: 'monospace',
    textAlign: 'center',
    letterSpacing: 1,
  },
  
  // Chatbot Styles
  chatButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: GAME_THEME.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: GAME_THEME.colors.text,
    zIndex: 1000,
    shadowColor: GAME_THEME.colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 8,
  },
  chatPing: {
    position: 'absolute',
    top: -3,
    right: -3,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: GAME_THEME.colors.pixelRed,
    borderWidth: 1,
    borderColor: GAME_THEME.colors.text,
  },
  chatModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  chatContainer: {
    height: '60%',
    backgroundColor: GAME_THEME.colors.background,
    overflow: 'hidden',
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: GAME_THEME.colors.surface,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: GAME_THEME.colors.primary,
  },
  chatHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chatHeaderTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
  chatMessages: {
    flex: 1,
    padding: 12,
  },
  messageContainer: {
    marginBottom: 8,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  botMessageContainer: {
    alignItems: 'flex-start',
  },
  messageText: {
    fontSize: 12,
    fontFamily: 'monospace',
    lineHeight: 16,
  },
  userMessageText: {
    color: GAME_THEME.colors.primary,
  },
  botMessageText: {
    color: GAME_THEME.colors.text,
  },
  chatInputContainer: {
    padding: 12,
    borderTopWidth: 2,
    borderTopColor: GAME_THEME.colors.primary,
    backgroundColor: GAME_THEME.colors.surface,
  },
  chatInput: {
    padding: 12,
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    fontSize: 12,
    minHeight: 44,
  },
  chatActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  chatActionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: GAME_THEME.colors.background,
    borderRadius: 4,
  },
  chatActionText: {
    fontSize: 10,
    color: GAME_THEME.colors.text,
    fontFamily: 'monospace',
    letterSpacing: 1,
  },
});