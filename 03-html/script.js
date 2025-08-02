// Connecting to ROS
const ros = new ROSLIB.Ros({ url: 'wss://i-043b809ad327e0600.robotigniteacademy.com/44e82885-4c8b-424d-989b-1349db998e57/rosbridge/' });

ros.on('connection', () => {
  console.log('Connected to rosbridge.');

  const cmdVel = new ROSLIB.Topic({
    ros,
    name: '/fastbot/cmd_vel',           // or '/cmd_vel' depending on your robot
    messageType: 'geometry_msgs/msg/Twist', // use 'geometry_msgs/msg/Twist' for ROS 2
  });

  // 0.2 m/s forward, 0.6 rad/s yaw
  const msg = new ROSLIB.Message({
    linear:  { x: 0.2, y: 0.0, z: 0.0 },
    angular: { x: 0.0, y: 0.0, z: 0.6 },
  });

  // Publish at 10 Hz for 3 seconds
  const hz = 10;
  let ticks = 3 * hz;
  const timer = setInterval(() => {
    cmdVel.publish(msg);
    if (--ticks <= 0) {
      clearInterval(timer);
      // Stop the robot at the end
      cmdVel.publish(new ROSLIB.Message({
        linear: { x: 0, y: 0, z: 0 }, angular: { x: 0, y: 0, z: 0 }
      }));
    }
  }, 1000 / hz);
});

ros.on('error', (e) => console.error('rosbridge error:', e));
ros.on('close', () => console.warn('rosbridge connection closed'));
