import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function useTyping(
  text,
  typingSpeed = 100,
  deletingSpeed = 50,
  pauseDuration = 3000,
  restartDelay = 500,
) {
  const reducedMotion = useReducedMotion();

  const [length, setLength] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion || !text) return;

    let timer;

    if (!isDeleting && length === text.length) {
      // Pause before deleting.
      timer = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else if (isDeleting && length === 0) {
      // Pause before typing again.
      timer = setTimeout(() => {
        setIsDeleting(false);
      }, restartDelay);
    } else {
      // Type or delete one character.
      timer = setTimeout(
        () => {
          setLength((current) => (isDeleting ? current - 1 : current + 1));
        },
        isDeleting ? deletingSpeed : typingSpeed,
      );
    }

    return () => clearTimeout(timer);
  }, [
    text,
    length,
    isDeleting,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    restartDelay,
    reducedMotion,
  ]);

  return reducedMotion ? text : text.slice(0, length);
}
