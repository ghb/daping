<template>
  <div ref="container" class="container"></div>
</template>

<script>

import * as THREE from 'three';
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader";


export default {
  name: 'Three3D',
  props: {
    address: {
      type: String,
      required: true,
    },
    size: {
      type: Number,
      required: true,
    },
  },
  mounted() {
    let container = this.$refs.container

    let clientHeight = container.clientHeight

    let clientWidth = container.clientWidth

    let clock = new THREE.Clock() //  时钟对象


    // 创建场景
    const scene = new THREE.Scene();
    const STATE = {
      NONE: -1,
      MOVE: 0,
      ZOOM_OR_PAN: 1,
      POSITION_MOVE: 1,
    }
    const mouseInfo = { startX: 0, startY: 0, isDown: false, startPointerDistance: 0, state: STATE.NONE }// 触控参数存储

    const rotateSpeed = 0.010; // 拖动速度 可自行调整
    const twoFirst = true
    const lastPoint = {
      touchStartX1: 0,
      touchStartY1: 0,
      touchStartX2: 0,
      touchStartY2: 0,
    }



    // 创建相机
    let camera = new THREE.OrthographicCamera(
      clientWidth / -10.5,
      clientWidth / 10.5,
      clientHeight / 10.5,
      clientHeight / - 10.5,
      0.1,
      1000
    );// 这边设置的是OrthographicCamera解决模型近大远小的问题

    // 相机位置
    camera.position.z = 1000; // 根据模型大小调整
    camera.position.y = 1000;
    camera.position.x = 1000;
    camera.lookAt(0, 0, 0)

    // 创建渲染
    let renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })
    renderer.setSize(clientWidth, clientHeight);
    renderer.setClearColor("rgb(61,157,233)", .1);


    container.appendChild(renderer.domElement);


    let controls = new OrbitControls(camera, renderer.domElement)

    // 控制器
    controls.enableDamping = true;
    controls.dampingFactor = 0.5;
    // 视角最小距离
    controls.minDistance = 3;
    // 视角最远距离
    controls.maxDistance = 800;
    // 最大角度
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.target = new THREE.Vector3(0, 0, 0);
    controls.autoRotate = true;


    // 如果需要添加环境贴图（添加背景环境）可以加上以下代码
    // import { RGBELoader} from "three/examples/jsm/loaders/RGBELoader"
    // let rgbeLoader = new RGBELoader();
    // const rgbUrl = "xxxxx"; // 环境贴图hdr文件路径
    // rgbeLoader.load(rgbUrl, envMap => {
    //     // 设置球形贴图
    //     envMap.mapping = THREE.EquirectangularReflectionMapping;
    //     // 设置环境贴图
    //     scene.background = envMap;
    //     scene.environment = envMap;
    // })

    // 渲染场景
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update(clock.getDelta())
      renderer.render(scene, camera);
    };

    animate();

    // 监听窗口缩放
    window.addEventListener("resize", () => {
      renderer.setSize(clientWidth, clientHeight);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    });


    const modelContainer = new THREE.Object3D();
    // const loader = new GLTFLoader();
    // const dracoLoader = new DRACOLoader()
    // dracoLoader.setDecoderPath('./draco/')

    // // 加载 glb 格式的 3D 模型
    // loader.setDRACOLoader(dracoLoader)
    // const modelPath = this.address // url是你模型的路径
    // loader.load(
    //   modelPath,
    //   (gltf) => {
    //     console.log(gltf);
    //     // 加载成功后的回调函数
    //     scene.add(gltf.scene);
    //     gltf.scene.scale.set(this.size, this.size, this.size)
    //   },
    //   (xhr) => {
    //     // 加载过程中的回调函数
    //     // emit("handleProgress",Math.floor((xhr.loaded / xhr.total) * 100))
    //     // 如果有写模型加载进度条的要求，可以在这里判断
    //   },
    //   (error) => {
    //     // 加载失败的回调函数
    //     console.error("Failed to load model", error);
    //   }
    // );

    let _this = this
    const modelPath = this.address // url是你模型的路径

    // 加载fbx格式模型
    let loader = new FBXLoader(); //创建一个FBX加载器
    loader.load(`${modelPath}`, function (object) {
      console.log(object);

      object.name = modelPath;
      // 缩放大小
      object.scale.set(_this.size, _this.size, _this.size);
      // object.rotateX(-Math.PI / 2);
      // object.rotateZ(Math.PI);
      scene.add(object);

    });



    // 环境光 (这是一定要的)
    const ambientLight = new THREE.AmbientLight(0xffffff, 2);
    scene.add(ambientLight);

    // 白色平行光(模型更明亮)
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2); // 参数自行调整
    directionalLight.position.x = 1;
    directionalLight.position.y = 1;
    directionalLight.position.z = 80;
    directionalLight.target = modelContainer; // target指向模型
    scene.add(directionalLight);

    // *创建点光源(这个看情况给)
    var pointLight = new THREE.PointLight(0xffffff, 500); // 设置点光源的颜色和强度
    pointLight.position.set(0, 0, 100); // 设置点光源的位置
    scene.add(pointLight);



  },
  beforeDestroy() {

  }
};
</script>

<style lang="less">
.container {
  width: 100%;
  height: 100%;
  cursor: pointer;
  position: relative;
}
</style>