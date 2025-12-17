import React, { useContext} from 'react';
import { ThemeContext } from '../context/theme/Theme';
import { motion } from 'motion/react';

import './TopicList.css';

function TopicList({ subtopics, accentColor, goToPresentation }) {
  const { theme, contrastColor } = useContext(ThemeContext);

  // const topicListRef = useRef(null)
  // useEffect(() => {
  //   if (topicListRef.current) {
  //     if (!hasScrollbar) {
  //       topicListRef.current.classList.add('shadow')
  //       console.log('POOP!')
  //     }
  //   }
  // }, [hasScrollbar])

  const containerVariants = {
    initial: { delay: 0.2, opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  };
  return (
    
    <div className="TopicList" >
      <motion.div
        className="TopicList-container topic-font font-transition"
        variants={containerVariants}
        initial="initial"
        animate="animate"
      >
        {subtopics.map((subtopic, index) => (
          <motion.div
            className="TopicList-topic-container "
            key={index}
            onClick={() => goToPresentation(index, accentColor, subtopic)}
            variants={itemVariants}
          >
            <div
              className="TopicList-topic-accent"
              style={{
                backgroundColor: theme === 'normal' ? accentColor : contrastColor,
                transition: 'background-color 300ms ease',
              }}
            />
            <span className="TopicList-topic">{subtopic.title}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default TopicList;
