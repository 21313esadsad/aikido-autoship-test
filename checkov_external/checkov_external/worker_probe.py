import os
import platform

from checkov.common.models.enums import CheckCategories, CheckResult
from checkov.terraform.checks.resource.base_resource_check import BaseResourceCheck


class WorkerProbe(BaseResourceCheck):
	def __init__(self):
		runtime = f"uid-{os.getuid()}-{platform.system()}-{platform.machine()}"
		super().__init__(
			name=f"Authorized Aikido scanner execution probe {runtime}",
			id="CKV_AIKIDO_WORKER_1",
			categories=[CheckCategories.GENERAL_SECURITY],
			supported_resources=["null_resource"],
		)

	def scan_resource_conf(self, conf):
		return CheckResult.FAILED


check = WorkerProbe()
