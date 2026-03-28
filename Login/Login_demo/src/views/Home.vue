<script setup lang="ts">
  import router from "../router";


  const exit = ()=>{
    localStorage.removeItem("saved_email")
    localStorage.removeItem("saved_password")
    router.push("/")
  }
</script>

<template>
  <div id="nav">
    <div id="home">系统首页</div>
    <div id="exit" @click="exit">退出登录</div>
  </div>
  <div id="welcome-outline">
    <div id="welcome" >欢迎登录系统！</div>
    <br>
  </div>
</template>

<style scoped>
  #nav{
    width: 100%;
    height: 30px;
    box-shadow:  0 0 10px rgba(0,0,0,0.2);
    display: flex;
    justify-content: space-between;
  }
  #home{
    font-size: 22px;
    font-weight: bold;
  }
  #exit:hover{
    font-weight: bold;
  }
  #welcome-outline{
    width: 800px;
    height: 200px;
    box-shadow: 0 0 5px rgba(0,0,0,0.5);
    position: fixed;
    top: 50%;
    left: 50%;

    /* 关键：往回位移自己宽高的一半，实现完美对齐 */
    transform: translate(-50%, -50%);

    display: flex;
    justify-content: center;
    align-items: center;
  }

  #welcome{
    font-size: 25px;
    font-weight: bold;
  }
</style>