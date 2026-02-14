import React from 'react';

function NoteActionButton({ variant, onClick, children, ...rest }) {
  const className =
    variant === 'delete'
      ? 'note-item__delete-button'
      : 'note-item__archive-button';

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  );
}

export default NoteActionButton;
