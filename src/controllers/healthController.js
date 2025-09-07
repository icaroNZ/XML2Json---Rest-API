export class HealthController {
  getHealth = (_req, res) => {
    res.status(200).json({ status: 'ok' });
  };
}
