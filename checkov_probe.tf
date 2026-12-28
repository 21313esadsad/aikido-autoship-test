resource "null_resource" "aikido_scanner_probe" {
  triggers = {
    branch_scan = "authorized-production-check"
  }
}
