const app = Vue.createApp({
  data() {
    return {
      counter: 0,
      text: "Not there yet"
    };
  },
  watch: {
    counter() {
      if (this.counter < 37) {
        this.text = "Not there yet";
      } else if (this.counter > 37) {
        this.text = "Too much!";
      } else {
        this.text = "Exactly!";
        const that = this;
        setTimeout(function () {
          that.counter = 0;
        }, 2000);
      }
    }
  },
  methods: {
    add5() {
      this.counter = this.counter + 5;
    },
    add1() {
      this.counter = this.counter + 1;
    }
  }
});

app.mount("#assignment");