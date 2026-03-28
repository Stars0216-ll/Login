<script setup lang="ts">
  import {ref} from "vue";
  import router from "../router";

  const username = ref('')
  const password = ref('')

  const LoginHandel = ()=>{
    if (username.value !="" && password.value!=""){
      alert("登录成功")
      localStorage.setItem("saved_email",username.value)
      localStorage.setItem("saved_password",password.value)
      router.push("./Home")
    }
    else {
    alert("账号或密码没有输入")
    }
  }
</script>

<template>
  <div class="outline">
        <h3 class="flag">登录</h3>
        <form >
            <input type="text" placeholder="账号" v-model="username">
            <br>
            <input type="password" placeholder="密码" v-model="password">
        </form>
        <button @click="LoginHandel">登录</button>

    </div>
</template>

<style scoped>
   .outline{
     width: 500px;
     height: 400px;
     border-radius: 20px;
     box-shadow:  0 0 10px rgba(0,0,0,0.5);
     display: flex;
     flex-direction: column;  /* 让里面的东西垂直排列（从上往下） */
     align-items: center;      /* 让里面的东西水平居中 */
     justify-content: flex-start; /* 让里面的东西垂直居中 */
     padding: 20px;

     position: absolute;top: 50%;
     left: 50%;
     transform: translate(-50%,-50%);
   }

   .flag{
     font-size: 50px;
     display: flex;
   }

  form {
    width: 100%;           /* 让表单撑满 500px 的宽度 */
    display: flex;
    flex-direction: column; /* 让输入框一个占一行 */
    align-items: center;    /* 让内部的 input 居中 */
  }

  input{
    width: 80%;
    height: 30px;
    border: 1px solid #ccc;
    border-radius: 5px;
  }

  button{
    font-size: 25px;
    color : white ;/*字体颜色*/
    width: 80%;
    height: 50px;
    background-color: #409eff;
    border: 1px solid #409eff;
    border-radius: 5px;
    margin: 20px;
  }

  button:hover {
  background-color: #66b1ff; /* 鼠标悬停变亮 */
}
</style>