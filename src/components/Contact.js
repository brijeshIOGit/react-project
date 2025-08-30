const Contact = () => {
  return (
    <div className="contact">
      <h1 className="font-bold text-3xl p-4 m-4"> Contact Us</h1>
      <form>
        <input className="border-2 m-4 p-2" type="text" placeholder="Name" />
        <br />
        <input className="border-2 m-4 p-2" type="text" placeholder="Message" />
        <br />

        <button className="border-2 m-4 p-2 bg-green-200 rounded-lg hover:bg-green-300">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Contact;
