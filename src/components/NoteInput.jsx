import React from 'react';

class NoteInput extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      title: '',
      body: '',
      bodyError: '',
    };

    this.onTitleChangeEventHandler = this.onTitleChangeEventHandler.bind(this);
    this.onBodyChangeEventHandler = this.onBodyChangeEventHandler.bind(this);
    this.onSubmitEventHandler = this.onSubmitEventHandler.bind(this);
  }

  onTitleChangeEventHandler(event) {
    const title = event.target.value.slice(0, 50);
    this.setState({ title });
  }

  onBodyChangeEventHandler(event) {
    const body = event.target.value;
    const bodyError = body.trim().length >= 10 ? '' : this.state.bodyError;

    this.setState({
      body,
      bodyError,
    });
  }

  onSubmitEventHandler(event) {
    event.preventDefault();

    const { title, body } = this.state;

    if (body.trim().length < 10) {
      this.setState({
        bodyError: 'Isi catatan minimal harus 10 karakter',
      });
      return;
    }

    this.props.addNote({ title, body });
    this.setState({
      title: '',
      body: '',
      bodyError: '',
    });
  }

  render() {
    const remainingChars = 50 - this.state.title.length;
    const isNearLimit = remainingChars < 10;

    return (
      <div className="note-input" data-testid="note-input">
        <h2>Buat catatan</h2>

        {this.state.bodyError && (
          <p className="note-input__feedback--error">{this.state.bodyError}</p>
        )}

        <form
          onSubmit={this.onSubmitEventHandler}
          data-testid="note-input-form"
        >
          <p
            className={`note-input__title__char-limit ${
              isNearLimit ? 'note-input__title__char-limit--warn' : ''
            }`}
            data-testid="note-input-title-remaining"
          >
            Sisa karakter: {remainingChars}
          </p>
          <input
            className="note-input__title"
            type="text"
            placeholder="Ini adalah judul ..."
            value={this.state.title}
            onChange={this.onTitleChangeEventHandler}
            required
            data-testid="note-input-title-field"
          />
          <textarea
            className="note-input__body"
            placeholder="Tuliskan catatanmu di sini ..."
            value={this.state.body}
            onChange={this.onBodyChangeEventHandler}
            required
            data-testid="note-input-body-field"
          />
          <button type="submit" data-testid="note-input-submit-button">
            Buat
          </button>
        </form>
      </div>
    );
  }
}

export default NoteInput;
